## Samasya

**Ek house number `n` (1 se 10^9 tak) proud hai jab har digit ko digits ki ginti ki power tak le jaakar jodne par sum `n` ho. Har ek ke liye `YES` ya `NO` print karo, teen functions use karke: `countDigits`, `power` aur `digitPowerSum`.**

```text
Input          Output
4              YES
153            NO
100            YES
7              YES
370
```

`153` me 3 digits hain: `1 + 125 + 27 = 153`. `100` se `1 + 0 + 0 = 1` milta hai, 100 nahi. `7` me ek digit hai, aur `7^1 = 7`. `370` se `27 + 343 + 0 = 370` milta hai.

## Samasya samjho

Turant code par mat koodo. Ye samasya teen chhote tools jodti hai, aur har ek ka apna jaal hai. Agar pehle har tool samjhoge, to baad me galti kam hogi.

> **Note:** Interview me jab samasya ke niyam me koi number ho ("power `k` tak le jao"), to poochho ki wo number kahan se aata hai. Yahan `k` fixed nahi hai: ye `n` ke digits ki ginti hai, aur har number ke saath badalta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **house numbers** milte hain, har line me ek.
- Har ek ke liye hume `k` chahiye, **digits ki ginti**. Number ke andar ke zero bhi **gine jaate hain**.
- Har digit ko power **`k`** tak le jaate hain, hamesha 3 nahi. Example 153 me cube sirf isliye hain kyunki 153 me teen digits hain.
- Sum ko `n` se milaate hain aur **`YES`** ya **`NO`** print karte hain.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain:

```cpp
int countDigits(long long n) {
    // how many digits n has
}

long long power(long long base, int exp) {
    // base multiplied exp times
}

long long digitPowerSum(long long n) {
    // k = countDigits(n); add power(digit, k) for each digit
}
```

`digitPowerSum` boss hai: wo `countDigits` ko ek baar aur har digit ke liye `power` ko ek baar bulata hai.

### House numbers ke baare me sawaal

- `n` kitna chhota ho sakta hai? **1.** Aur har ek digit wala number proud hai, kyunki `d^1 = d`.
- `n` kitna bada ho sakta hai? **10^9**, jisme 10 digits hain. Ye 32-bit `int` me aa jaata hai.
- Kya `n` ke andar zero ho sakte hain? **Haan**, jaise `370` ya `8208`. Zero sum me `0^k = 0` jodta hai, par phir bhi ek digit gina jaata hai.

### Sum ke baare me sawaal

- Sum kitna bada ho sakta hai? **Lagbhag 3.5·10^9.** `999999999` ke liye ye `9 × 9^9 = 3486784401` hai. Ye `int` ki limit 2147483647 se aage hai, isliye sum C++ me `long long` aur Java me `long` hai.

> **Note:** Input `int` me aata hai, par usse nikali gayi ek value nahi aati. Sirf input ke liye nahi, har variable ke liye poochho "ye kitna bada ho sakta hai?".

### Output ke baare me sawaal

- Har line me ek shabd, `YES` ya `NO`, input ke kram me.

## Hal tak pahuncho

Chalo kuch examples dekhte hain.

```text
153   ->  1 + 125 + 27 = 153          ->  YES
```

**Kyun ye example?** Ye ek se zyada digit wala sabse aasan proud number hai, aur statement wala bhi. `power` check karne ke liye achha hai.

```text
1634  ->  1 + 1296 + 81 + 256 = 1634  ->  YES
```

**Kyun ye example?** Isme 4 digits hain, to power 4 hai, 3 nahi. Ye hamesha cube lene wali galti pakadta hai.

```text
370   ->  27 + 343 + 0 = 370          ->  YES
```

**Kyun ye example?** Isme zero hai. Zero sum me kuch nahi jodta, par use digit ki tarah ginna zaroori hai, warna `k` galat aata hai.

Haath se hum `370` chalayenge. Isme zero hai, jo sabse mushkil hissa hai.

Kuch observations:

- Proud numbers kam milte hain: 10^9 se neeche sirf 31 hain. Zyadatar jawab `NO` hain.
- `k` har number ke liye ek baar nikalta hai, har digit ke liye nahi.
- Digits ko `n % 10` se right se padh sakte hain, bilkul digit sum ki tarah. Jodne ke kram se fark nahi padta.

### Brute force

Sabse seedha idea: number ko text ki tarah padho. Text ki lambai `k` hai, aur har character ek digit hai.

```python
total = sum(int(ch) ** len(text) for ch in text)
answer = "YES" if total == int(text) else "NO"
```

Ye sahi aur chhota hai. Par ye teeno tools ko `len` aur `**` ke peeche chhupa deta hai, aur yahi wo tools hain jo samasya hume banane aur dobara use karne ko kehti hai. Chalo unhe banate hain.

### Optimal

**Tool 1: `countDigits(n)`.** `n / 10` se aakhri digit hatao aur gino, jab tak `n` 0 na ho:

```python
def count_digits(n):
    count = 0
    while n > 0:
        count += 1
        n //= 10
    return count
```

**Tool 2: `power(base, exp)`.** 1 se shuru karo aur `exp` baar multiply karo:

```python
def power(base, exp):
    result = 1
    for _ in range(exp):
        result *= base
    return result
```

**Tool 3: `digitPowerSum(n)`.** `k` ek baar nikaalo, phir har digit ke liye `power(digit, k)` jodo:

```python
def digit_power_sum(n):
    k = count_digits(n)
    total = 0
    while n > 0:
        total += power(n % 10, k)
        n //= 10
    return total
```

Chalo `370` ko haath se chalate hain, pehli call se shuru karke:

- `count_digits(370)`: `count = 1, n = 37`; `count = 2, n = 3`; `count = 3, n = 0`. Ye `k = 3` lautata hai.
- Aakhri digit `0`: `power(0, 3) = 0`, `total = 0`, `n = 37`.
- Aakhri digit `7`: `power(7, 3) = 343`, `total = 343`, `n = 3`.
- Aakhri digit `3`: `power(3, 3) = 27`, `total = 370`, `n = 0`.
- `370 == 370`, to hum `YES` print karte hain.

Ek galat raasta jo dekhna chahiye: `countDigits` ki pehli koshish me log kabhi-kabhi `while n % 10 != 0` loop likhte hain, ise "jab tak digit hai" samajhkar. `370` ka pehla hi digit 0 hai, to loop kabhi nahi chalta aur `k = 0` aata hai. Phir har `power(d, 0) = 1`, sum 3 aata hai, aur code `NO` print karta hai. **Seekh: "kya koi digit bacha hai?" ka matlab `n > 0` hai, "kya aakhri digit nonzero hai?" nahi. Zero ek asli digit hai.**

> **Note:** `power` ko akele `power(5, 3) = 125`, `power(7, 1) = 7` aur `power(9, 0) = 1` par test karo. Jo loop ek baar kam ya zyada chalta hai, wo turant dikh jaata hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `countDigits` `n > 0` par loop karta hai? Haan, to andar ke zero gine jaate hain.
- Kya `power` 1 se shuru hokar theek `exp` baar multiply karta hai? Haan.
- Kya `power` ko `k` diya jaata hai, number 3 nahi? Haan.
- Kya sum 64-bit value hai? Haan, ye lagbhag 3.5·10^9 tak ja sakta hai.
- Kya `digitPowerSum` `n` ki copy par kaam karta hai, taaki `main` ke paas milaane ke liye `n` rahe? Haan: function ko apni copy milti hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam har chhote tool ko sahi banane me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain: har house number ke digits ki ginti, sum, aur jawab.

[[visual:proud-numbers-dry-run]]

### Time complexity kya hai?

`countDigits` `k` kadam leta hai, aur `digitPowerSum` `power` ko `k` baar bulata hai, har baar `k` kadam, to ek number `O(k^2)` leta hai jahan `k ≤ 10`. Ye ek chhota constant hai, aur kul Time complexity `O(t)` hai.

### Space complexity kya hai?

Logic ke liye `O(1)` extra, aur output ka text.

### Dilchasp observations

- Teen tools, har ek alag se test hua, milkar ek chhota function bante hain.
- Function parameters copy hote hain: `digitPowerSum` apne `n` ko 0 tak chhota kar sakta hai jabki `main` asli rakhta hai.
- Proud numbers itne kam hain ki saare 31 ki list bhi chal jaati, par tabhi jab hamare jaise program ne unhe dhoondha ho.

### Aam galtiyan

- Hamesha power 3 use karna, jo sirf teen digit wale numbers par chalta hai.
- Aisa `countDigits` jo zero digit par ruk jaaye, jo `370`, `407` aur `8208` tod deta hai.
- Aisa `power` jiska loop `exp - 1` ya `exp + 1` baar chale.
- Sum ko `int` me rakhna.

### Edge cases jo hamare tests jaanchte hain

Saare ek digit wale numbers, 10^9 se neeche ka har proud number, andar zero wale proud numbers (`370`, `407`, `8208`, `24678050`), proud numbers ke padosi, ten ki powers, sabse badi value `1000000000`, aur ek input me 10,000 numbers.

### Interview follow-ups

- "`N` tak ke saare proud numbers ki list kaise banaoge?" 1 se `N` tak loop karo aur `digitPowerSum` bulao; tez karne ke liye saare `d` aur `k` ke liye `power(d, k)` pehle nikaal lo.
- "Kya proud numbers ki list kabhi khatam nahi hoti?" Hoti hai. 61 digits wala number kam se kam 10^60 hai, par uska sum zyada se zyada `61 × 9^61` hai, jo chhota hai. To proud number me zyada se zyada 60 digits hote hain, aur list khatam hoti hai.

**Reflection naye idea ko purane se jodta hai: digit loop `digitSum`, `countDigits` aur `digitPowerSum` me ek hi tool hai; har round me kya jodte hain, bas wahi badalta hai.**
