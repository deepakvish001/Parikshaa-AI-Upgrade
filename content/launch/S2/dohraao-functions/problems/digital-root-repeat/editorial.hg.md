## Samasya

**Har `n` (0 se 10^18 tak) ke liye `n` ko uske digits ke sum se badalte raho jab tak ek digit na bache. Wo digit aur kitne rounds lage, dono print karo. `digitSum(n)` likho, aur `solve(n)` likho jo use loop me bulaye.**

```text
Input          Output
3              2 3
9875           7 0
7              1 1
1000
```

9875 → 29 → 11 → 2 me 3 rounds lagte hain. 7 me pehle se ek digit hai, to 0 rounds. 1000 → 1 me 1 round lagta hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan key sawaal hai "agar `n` me pehle se ek digit ho to?", kyunki isi se tay hota hai ki loop apni condition kahan check kare.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` numbers milte hain, 2·10^4 tak.
- Har ek ke liye hum **do numbers print karte hain**: aakhri digit, phir **rounds ki ginti**.
- Ek round matlab `digitSum` ki ek call. Hum **jaise hi** number me ek digit bache, ruk jaate hain.
- Ek digit wale `n` ko **0 rounds** lagte hain.
- `n` **10^18** ho sakta hai, to use 64 bits chahiye: `long long` / `long`.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain:

```cpp
long long digitSum(long long n) {
    // return the sum of the digits of n
}

void solve(long long n) {
    // call digitSum while n has two or more digits, count the calls, print both
}
```

`digitSum` ek value lautata hai. `solve` kuch nahi lautata; wo print karta hai. Wo ek `void` function hai.

### Input ke baare me sawaal

- Kya `n` 0 ho sakta hai? **Haan.** Usme ek digit hai, to jawab `0 0` hai.
- Kya `n` pehle se ek digit ka ho sakta hai? **Haan.** Tab 0 rounds.
- `n` kitna bada ho sakta hai? **10^18.** Isme 19 digits hain, to ye 32-bit `int` me nahi aata.
- Kitne rounds ho sakte hain? **Zyada se zyada 3**, in limits ke liye, jaise hum dekhenge.

> **Note:** Har "jab tak" wale loop me asli sawaal hai "ruke kab?". Rukne ki condition pehle shabdon me likho: "jab `n` 10 se chhota ho, ruk jao".

### Output ke baare me sawaal

- Ek line par do numbers, pehle digit, phir rounds, beech me ek space.
- Har input number ke liye ek line, input ke kram me.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
9875  ->  2 3
```

**Kyun ye example?** Isme teen rounds lagte hain, yahan sabse zyada. Jo code digits sirf ek baar jodta hai wo `29 1` print karta hai. Haath se chalane ke liye hum yahi lenge.

```text
7  ->  7 0
```

**Kyun ye example?** Ye edge case hai: ek bhi round nahi. Jo code hamesha pehle ek round karta hai wo `7 1` print karta hai.

```text
1000  ->  1 1
```

**Kyun ye example?** Iske andar zeros hain. Ek round kaafi hai, aur zeros kuch nahi jodte.

Kuch observations:

- Ek round ke baad 10^18 se chhota number zyada se zyada 9 × 18 = 162 ban jaata hai. To doosra round ek chhote number par chalta hai.
- Doosre round ke baad value zyada se zyada 9 + 9 = 18 hai (99 se), to teesra round hamesha khatam kar deta hai. Isiliye zyada se zyada 3 rounds hain.
- `digitSum` khud wahi function hai jo pichhle chapters me tha: `n % 10` lo, phir `n / 10`, jab tak `n` 0 na ho.

### Brute force

Sabse seedha idea hai number ko text ki tarah lena: characters ko digits ki tarah jodo, aur jab tak text me ek se zyada character hai, dohraao.

```python
s = str(n)
steps = 0
while len(s) > 1:
    s = str(sum(int(c) for c in s))
    steps += 1
```

Ye sahi hai aur yahan kaafi tez bhi. Par ye baar-baar number aur text ke beech badalta hai, aur C++ ya Java me number wale version se zyada code maangta hai.

### Optimal

Hum apne do functions ke saath number wala version likhte hain. `digitSum` har baar aakhri digit utaarta hai:

```python
def digit_sum(n):
    total = 0
    while n > 0:
        total += n % 10
        n //= 10
    return total
```

Phir `solve` ise dohraata hai. Condition har round se **pehle** check hoti hai, to ek digit wala `n` loop me ghusta hi nahi:

```python
def solve(n):
    steps = 0
    while n >= 10:
        n = digit_sum(n)
        steps += 1
    print(n, steps)
```

Chalo `9875` par haath se chalate hain, `steps = 0` se shuru karke:

- `9875 >= 10`: `digit_sum(9875) = 9 + 8 + 7 + 5 = 29`. `n = 29`, `steps = 1`.
- `29 >= 10`: `digit_sum(29) = 2 + 9 = 11`. `n = 11`, `steps = 2`.
- `11 >= 10`: `digit_sum(11) = 1 + 1 = 2`. `n = 2`, `steps = 3`.
- `2 >= 10`? Nahi. Loop khatam. Hum `2 3` print karte hain.

> **Note:** `while` loop pehle check karta hai aur zero baar bhi chal sakta hai. `do-while` loop check se pehle ek baar chalta hai. "Kitne rounds" me zero mumkin hona chahiye, to `while` sahi auzaar hai.

Ek galat raasta jo dekhna chahiye: pehli koshish me log aksar `n = digit_sum(n)` ek baar likhkar print kar dete hain. Ye 1000 aur 23 par chalta hai, to theek lagta hai. Phir 9875 se 29 aata hai. **Seekh: statement me "jab tak" ka matlab loop hai, ek kadam nahi. Aisa input test karo jisme ek se zyada round lage.**

Ek follow-up idea: sirf aakhri digit ka ek formula hai. `n > 0` ke liye ye `1 + (n - 1) % 9` hai, aur `n = 0` ke liye 0. Par formula rounds ki ginti nahi batata, to yahan loop phir bhi chahiye.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya loop `while (n >= 10)` hai, jo pehle round se pehle check hota hai? Haan.
- Kya `steps` `solve` ke andar 0 se shuru hota hai, taaki har number naya shuru ho? Haan.
- Kya `n` aur sum `long long` / `long` hain? Haan. JavaScript me hum `BigInt` lete hain, kyunki 10^18 2^53 se bada hai.
- Kya pehle digit, phir rounds print hote hain? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain: har round, aur har print hui line.

[[visual:digital-root-repeat-dry-run]]

### Time complexity kya hai?

Pehla round 19 digits tak dekhta hai, aur agle rounds 3 ya kam digits. To har number `O(d)` hai, jahan `d` uske digits ki ginti hai, aur kul Time complexity `O(t · d)` hai: lagbhag 2·10^4 × 25 digit steps.

### Space complexity kya hai?

`O(1)` extra: sirf `n`, `total` aur `steps`.

### Dilchasp observations

- Loop hamesha jaldi khatam hota hai, kyunki ek round 19 digit ke number ko bhi zyada se zyada 162 bana deta hai.
- `digitSum` bina kisi badlaav ke dobara use hua. Sirf uske aas-paas ka loop naya hai.
- Aakhri digit `n` ko 9 se divide karne par bachne wala remainder hai, 0 ki jagah 9 ke saath (`n = 0` ko chhodkar). Isiliye formula kaam karta hai.

### Aam galtiyan

- Digits sirf ek baar jodna.
- `do-while` lagana, jisse ek digit wala number 1 round batata hai.
- `n` ke liye `int` lena, jo 10^18 nahi rakh sakta.
- Agle number ke liye `steps` reset karna bhool jaana.

### Edge cases jo hamare tests jaanchte hain

`n = 0`, har ek digit wala number, 10^18, nines se bana 18 digit ka number, ten ki powers, 9 ke multiples, `int` ki limit se thode bade numbers, aur kai 18 digit ke numbers jinme theek 3 rounds lagte hain.

### Interview follow-ups

- "Aakhri digit `O(1)` me nikaalo." `n > 0` ke liye `1 + (n - 1) % 9` use karo.
- "Agar `n` me 10^5 digits hon to?" Use string ki tarah padho, uske characters ek baar jodo, aur baaki chhote numbers hain.

**Reflection naye idea ko purane se jodta hai: "jab tak dohraao" wahi `digitSum` tool hai, ek counter wale `while` loop me lipta hua.**
