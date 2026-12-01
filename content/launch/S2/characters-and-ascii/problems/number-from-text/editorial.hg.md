## Samasya

**Hume 18 digits tak ke codes milte hain, shayad aage zeros ke saath. Har code ke liye hume wo number print karna hai jo code dikhata hai, bina aage ke zeros ke, aur wo number plus 1. Number hum khud `c − '0'` se function `toNumber(s)` ke andar banate hain, 64-bit type ke saath.**

```text
Input      Output
3          7 8
007        2026 2027
2026       0 1
0
```

`007` ka matlab `7` hai. `2026` me aage koi zero nahi. Code `0` ka matlab `0` hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. "Kitne digits?" data type tay karta hai, aur yahan galat type bina kisi error ke galat jawab deta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **codes** milte hain. Har code **digits ki string** hai, abhi number nahi.
- Code **zeros se shuru** ho sakta hai. Wo value nahi badalte.
- Har code ke liye hum **do numbers** print karte hain: value, aur value **plus 1**.
- Hume digits se **number khud banana hai**. Koi library parsing nahi.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
long long toNumber(const string& s) {
    long long n = 0;
    // read the digits of s from left to right and build n
    return n;
}
```

Loop abhi nahi pata. Par ye pata hai ki andar kya jaata hai (ek string), bahar kya aata hai (64-bit number), aur `n` `0` se shuru hota hai.

### Codes ke baare me sawaal

- Kitne codes? **10^4 tak.**
- Ek code kitna lamba hai? **1 se 18 digits.**
- Kya ye sirf zeros ho sakta hai? **Haan**. Tab value `0` hai.
- Kya isme doosre characters ho sakte hain? **Nahi**. Sirf `0` se `9`.

### Value ke baare me sawaal

- Ye kitni badi ho sakti hai? **999999999999999999 tak**, 10^18 se thoda kam.
- Kya ye `int` me aati hai? **Nahi**. `int` 2^31 − 1 = 2147483647 par ruk jaata hai, jo sirf 10 digits hai.
- Kya ye 64 bits me aati hai? **Haan**. Signed 64-bit integer 9 · 10^18 se aage jaata hai, to value plus 1 bhi, jo zyada se zyada 10^18 hai, aa jaata hai.

> **Note:** Type chunne se pehle digits gino. 9 digits tak `int` me aata hai; 18 digits tak `long long` ya `long` chahiye. 19 digits ke number ke liye poori tarah string hi chahiye.

### Output ke baare me sawaal

- `t` lines, har ek me do numbers, bina aage ke zeros. Sirf zeros wale code ke liye: `0 1`.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
2026   ->  2026 2027
```

**Kyun ye example?** Ye sabse aasan hai: aage koi zero nahi, aur value chhoti hai. Ye jaanchta hai ki hum digits sahi kram me padhte hain.

```text
000000004294967296   ->  4294967296 4294967297
```

**Kyun ye example?** Isme aage 8 zeros hain, aur value 2^32 hai, `int` se bahut aage. `int` ke saath ye `0 1` print karta hai.

```text
007, 2026, 0   ->  7 8, 2026 2027, 0 1
```

**Kyun ye example?** Isme aage ke zeros, `2026` ke beech ka zero, aur sirf `0` wala code, sab hain. Ye haath se chalane laayak chhota hai. Haath se chalane ke liye hum yahi lenge.

Kuch observations:

- Digit character khud digit nahi hai: `'7'` ka code 55 hai. Lesson ka formula `c − '0'` use `7` me badalta hai.
- Jab daayein naya digit `d` aata hai, purana number ek jagah baayein khisak jaata hai: wo `n * 10 + d` ban jaata hai. `20` aur digit `2` ke liye ye `202` hai.
- Agar `n` ab bhi `0` hai, to `0 * 10 + 0` bhi `0` hai. To **aage ke zeros apne aap gaayab ho jaate hain**.

### Brute force

School me jagah ki value seekhne wala tareeka: aage ke zeros hatao, phir digits ko **daayein se** padho aur har digit guna uski jagah ki value jodo: 1, 10, 100, waghera.

```python
i = 0
while i < len(s) - 1 and s[i] == "0":
    i += 1
core = s[i:]
n = 0
place = 1
for c in reversed(core):
    n += "0123456789".index(c) * place
    place *= 10
```

Ye sahi hai. Par isme zeros hatane ke liye ek aur pass, jagah ki value ke liye doosra variable, aur har character ko digit banane ke liye ek lookup chahiye. Baayein se daayein wala idea ye sab ek line me karta hai.

### Optimal

1. `n = 0` se shuru karo.
2. Har character `c` ke liye, baayein se daayein: `d = c − '0'`, phir `n = n * 10 + d`.
3. `n` lautao. Ise `long long` (C++) ya `long` (Java) me rakho.

Chalo pehle sample par haath se chalate hain, har code ke index 0 se shuru karke:

- `007`: `'0'` se `n = 0 * 10 + 0 = 0`; agla `'0'` `n = 0` hi rakhta hai; `'7'` se `n = 0 * 10 + 7 = 7`. Hum `7 8` print karte hain.
- `2026`: `n = 2`, phir `2 * 10 + 0 = 20`, phir `20 * 10 + 2 = 202`, phir `202 * 10 + 6 = 2026`. Hum `2026 2027` print karte hain.
- `0`: `n = 0`. Hum `0 1` print karte hain.

Output mel khaata hai.

Ek galat raasta jo dekhna chahiye: Java me `int n = 0` likhna theek compile hota hai aur har chhote example par pass hota hai. Par `000000004294967296` par int 2147483647 ke baad ghoom jaata hai, aur value `0` nikalti hai. C++ me wahi overflow undefined behaviour hai, to jo print ho uspar bhi bharosa nahi kar sakte. Doosri galti hai pehle number ke liye code ka text hi print karna: `2026` par sahi dikhta hai aur `007` par galat. **Seekh: type sabse badi mumkin value se chuno, aur wo number print karo jo tumne banaya, wo text nahi jo padha.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `n` `0` se shuru hota hai? Haan.
- Kya hum `c − '0'` use karte hain, `c` nahi? Haan. `c` jodne se har digit par 48 zyada jud jaata.
- Kya `n` 64-bit type hai? Haan, `long long` ya `long`.
- Kya `n + 1` bhi 64 bits me nikalta hai? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko ek-ek digit chalte dekhte hain: digit, aur `n` ki nayi value.

[[visual:number-from-text-dry-run]]

### Time complexity kya hai?

Har digit par ek kadam, to time complexity har code ke liye `O(|s|)` aur kul `O(t · |s|)` hai, zyada se zyada 1.8 · 10^5 kadam.

### Space complexity kya hai?

`O(1)` extra: variable `n`.

### Dilchasp observations

- `n = n * 10 + d` numbers wale digit loop ka ulta hai: `d = n % 10`, `n = n / 10` digits utaarta hai, ye unhe lagata hai.
- Aage ke zeros ke liye koi alag case nahi chahiye. Formula khud unhe nazarandaaz karta hai.
- Type digits ki ginti se tay hota hai, code se nahi. 9 digits `int` me aate hain; 18 ke liye 64 bits chahiye.

### Aam galtiyan

- `int` accumulator, jo 2^31 − 1 ke baad ghoom jaata hai (Java) ya overflow hota hai (C++).
- `c − '0'` ki jagah `c` jodna.
- Input ka text print karna, jisme aage ke zeros reh jaate hain.
- JavaScript me normal `Number` use karna, jo sirf 2^53 tak sahi hai. `BigInt` use karo.

### Edge cases jo hamare tests jaanchte hain

Ek akela `0`, 18 zeros ka code, `2147483647` aur `2147483648` (`int` ka kinara), `4294967295`, sabse badi 18-digit value, beech me aur aakhir me zeros, aur ek saath 10^4 codes.

### Interview follow-ups

- "Agar code me 10^5 digits hon to?" Koi type use nahi rakh sakta. Use string hi rakho aur digit-dar-digit kaam karo, jaise digit sum se 3 se divisibility jaanchna.
- "Number ko base 2 me padho." Wahi loop, `n = n * 2 + d` ke saath.

**Reflection naye idea ko purane se jodta hai: text se number banana number wale chapter ka digit loop ulta chalana hai, aur `c − '0'` character aur digit ke beech ka pul hai.**
