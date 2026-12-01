## Samasya

**`0` se `10^18` tak ke har number ke liye print karo ki usme kitne digits hain aur uske digits ka jod kya hai. `to_string` / `String.valueOf` ka use karke function `digitInfo(n)` likho jo ye line lautaye.**

```text
Input     Output
3         4 10
2026      1 0
0         2 9
45
```

`2026` me 4 digits hain, jod `2 + 0 + 2 + 6 = 10`. `0` me 1 digit hai, jod `0`. `45` me 2 digits hain, jod `9`.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Digits wale sawaalon me hamesha poochho "kya number 0 ho sakta hai?". Zero wo number hai jo sabse zyada digit loops todta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **numbers** milte hain, har line me ek.
- Har ek ke liye hum **do jawab** print karte hain: **digits ki ginti** aur **digits ka jod**.
- `0` me **ek digit** hai, zero digits nahi.
- Numbers **`10^18`** tak jaate hain, jisme 19 digits hain.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
string digitInfo(long long n) {
    // count the digits of n and add them up
}
```

Andar ek number jaata hai, aur bahar text ki ek line aati hai.

### Numbers ke baare me sawaal

- Kya number 0 ho sakta hai? **Haan**. Uska jawab `1 0` hai.
- Kya wo negative ho sakta hai? **Nahi**. To text me koi minus sign nahi.
- Kitna bada? **`10^18` tak.** Ye `int` me nahi aata (jo `2147483647` par ruk jaata hai), isliye hum use `long long` / `long` me padhte hain.
- Kya khud `10^18` allowed hai? **Haan**. Usme 19 digits hain aur digit sum `1` hai.

> **Note:** "Kitna bada ho sakta hai?" type tay karta hai. `10^18` 64-bit number me aata hai, jo lagbhag `9.2 * 10^18` tak jaata hai. Agar use `int` me padhoge, to C++ ka `cin` fail hota hai aur Java ka `Integer.parseInt` error throw karta hai.

### Output ke baare me sawaal

- Har number ke liye ek line: ginti, ek space, jod.
- Sabse bada jod `999999999999999999` ka hai: 18 nines, jod `162`. Chhote numbers, to jod ke liye `int` kaafi hai.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
45    ->  2 9
```

**Kyun ye example?** Sabse aasan case: do digits, `4 + 5 = 9`.

```text
0     ->  1 0
```

**Kyun ye example?** Zero ek character `"0"` se likha jaata hai, to usme ek digit hai. Bahut se loops yahan galti karte hain.

```text
1000000000000000000  ->  19 1
```

**Kyun ye example?** Sabse bada allowed number. Isme 19 digits hain, aur unme se sirf ek zero nahi hai. Ye ye bhi jaanchta hai ki hum 64-bit numbers padhte hain.

Kuch observations:

- **Number ke text me har digit ka ek character hota hai.** To `to_string(n)` ki lambai digits ki ginti hai.
- Har character `ch` ek digit hai, aur **`ch - '0'`** use uski value bana deta hai, jaise character codes me seekha tha.
- `to_string(0)` `"0"` hai, jiski lambai 1 hai. **Text wala tareeka bina kisi special case ke zero sahi karta hai.**

### Brute force

Ganit wala tareeka: `n % 10` se aakhri digit lo, jodo, `n / 10` se hatao, aur gino, jab tak `n` 0 na ho jaaye.

```python
count, total = 0, 0
while n > 0:
    total += n % 10
    count += 1
    n //= 10
```

Ye `0` ko chhodkar har number ke liye sahi hai: loop kabhi nahi chalta, to ginti `0` aati hai. Ise theek karne ke liye special case ya aisa loop chahiye jo kam se kam ek baar chale. Chalta hai, par bhoolna aasan hai.

### Optimal

Number ko text banao aur text padho:

```python
def digit_info(n):
    s = str(n)
    total = 0
    for ch in s:
        total += ord(ch) - ord("0")
    return str(len(s)) + " " + str(total)
```

C++ me: `string s = to_string(n);`, phir har `ch` ke liye `total += ch - '0';`, aur `s.size()` ginti hai. Java me: `String s = String.valueOf(n);`, `s.charAt(i) - '0'` aur `s.length()` ke saath.

Chalo `2026` par haath se chalate hain, index 0 se shuru karke:

- `s = "2026"`, to ginti `4` hai.
- index 0: `'2'`, `total = 2`.
- index 1: `'0'`, `total = 2`.
- index 2: `'2'`, `total = 4`.
- index 3: `'6'`, `total = 10`.
- Jawab `"4 10"` hai.

> **Note:** Jab bhi sawaal **digits** ke baare me ho, number ko text banana achhi trick hai: kitne, pehla kaunsa, kya palindrome hai. Text har digit ko ek index deta hai.

Ek galat raasta jo dekhna chahiye: learner `int n; cin >> n;` likhta hai kyunki samples me numbers "chhote dikhte" hain. `10^18` par `cin` fail hota hai, `n` ko galat value milti hai, aur uske baad ka har number `0` padha jaata hai. **Seekh: type constraints se chuno, samples se nahi.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `n` 64-bit me padha? Haan, `long long` / `long`.
- Kya `0` `1 0` deta hai? Haan, `to_string(0)` `"0"` hai.
- Kya `ch - '0'` `'7'` ko `7` banata hai? Haan.
- Kya dono jawabon ke beech ek space hai? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam text wala tareeka chunne me tha, jisme zero ka jaal hi nahi.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: har number ka text aur digit-dar-digit badhta jod.

[[visual:digit-info-dry-run]]

### Time complexity kya hai?

Har number me zyada se zyada 19 digits hain, to har ek kuch hi kadam hai. Time complexity `O(t)` hai, ya `O(total digits)`.

### Space complexity kya hai?

`O(1)` extra: ek number ke text me zyada se zyada 19 characters hain. Aur print se pehle jama kiya output.

### Dilchasp observations

- Text wala aur `% 10` wala tareeka ek hi jawab dete hain, bas seedha `while (n > 0)` loop kehta hai ki `0` me koi digit nahi.
- `do ... while` loop bhi zero theek kar deta hai, kyunki wo kam se kam ek baar chalta hai.
- `10^18` ka digit sum `1` hai, par `10^18 - 1` ka digit sum `162` hai. Padosi numbers ke jod bahut alag ho sakte hain.

### Aam galtiyan

- `while (n > 0)` jo `0` ke liye `0` digits deta hai.
- `int` me padhna: bade numbers par galat values ya crash.
- Digit (`7`) ki jagah character code (`'7'` 55 hai) jodna.
- Ginti se pehle jod print karna.

### Edge cases jo hamare tests jaanchte hain

Akela `0` aur bahut se zeros, ek digit wale numbers, `10^18` tak ki ten ki powers, 18 nines, `2147483647` se thode bade numbers, aur 40000 numbers.

### Interview follow-ups

- "Kya digit sum 9 se divisible hai?" Tab number bhi 9 se divisible hai; ye text par hi jaanch sakte ho.
- "Sabse bada digit dhoondho." Wahi loop, jod ki jagah maximum rakho.

**Reflection naye idea ko purane se jodta hai: `to_string` number ke sawaal ko string ka sawaal bana deta hai, aur string par chalna hume pehle se aata hai.**
