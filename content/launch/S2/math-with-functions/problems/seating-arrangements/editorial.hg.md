## Samasya

**`n` cousins `n` chairs ki ek row me baithte hain. Print karo ki kitne alag kram hain, jo `n!` hai. Ek function `factorial(n)` likho, aur yaad rakho ki `0! = 1`.**

```text
Input    Output
3        6
3        1
0        120
5
```

3 cousins 3 · 2 · 1 = 6 kramon me baith sakte hain. Koi na ho to theek 1 tareeka hai: khaali row. 5 cousins dete hain 5 · 4 · 3 · 2 · 1 = 120.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me poochho "sabse chhote input ka jawab kya hai?" aur jaancho ki tumhara formula usse milta hai. Yahan sabse chhota input `n = 0` hai, aur kai pehli koshishein uske liye 0 print karti hain.

Chalo statement ko uske **key hisson** me todte hain:

- Hume **`n`** ki `t` values milti hain, cousins ki ginti.
- Har `n` ke liye hum **ek number** print karte hain: alag kramon ki ginti.
- Ginti **n factorial** hai: `1 × 2 × ... × n`.
- `n = 0` ke liye jawab **1** hai, 0 nahi.

Ye gunaa kyun hai? Chairs ko baayein se daayein bharo. Pehli chair ke `n` vikalp hain. Wo bhar gayi to doosri chair ke `n − 1` vikalp, phir `n − 2`, aakhri chair ke liye 1 tak. Ek chair ka har vikalp agli chair ke har vikalp ke saath ja sakta hai, isliye hum **multiply** karte hain.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
long long factorial(int n) {
    // return 1 * 2 * ... * n, and 1 when n is 0
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki ek chhota number andar jaata hai aur shayad bahut bada number bahar aata hai.

### `n` ke baare me sawaal

- Kya `n` 0 ho sakta hai? **Haan**. Jawab 1 hai.
- Kya `n` 1 ho sakta hai? **Haan**. Ek cousin, ek chair, ek kram.
- `n` kitna bada ho sakta hai? **20 tak.**
- Kya ek hi `n` do baar aa sakta hai? **Haan**. Har line ka jawab alag se dena hai.

### Output ke baare me sawaal

- Jawab kitna bada ho sakta hai? **20! = 2432902008176640000**, lagbhag 2.4 · 10^18. Ye `long long` (C++) aur `long` (Java) me aa jaata hai, jinki seema lagbhag 9.2 · 10^18 hai. 21! fit nahi hoga.
- `int` kab kam padta hai? **13! par**: 12! = 479001600 fit hota hai, par 13! = 6227020800, 2147483647 se aage hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
3   ->  6
```

**Kyun ye example?** Ye itna chhota hai ki har kram haath se likh sakein: ABC, ACB, BAC, BCA, CAB, CBA. Isse formula ek aise case par sabit hota hai jo hum dekh sakte hain.

```text
0   ->  1
```

**Kyun ye example?** Ye sabse chhota input hai aur galat karna sabse aasan. Loop bilkul nahi chalna chahiye, aur jawab phir bhi 1 hona chahiye.

```text
13  ->  6227020800
```

**Kyun ye example?** Ye pehla jawab hai jo `int` me nahi aata. Ye hamara data type jaanchta hai.

Haath se chalane ke liye hum 3 lenge.

Kuch observations:

- `n!` bahut tez badhta hai: har step pehle se bade number se multiply karta hai.
- `n! = n × (n − 1)!`. Har jawab pichhla jawab guna `n` hai.
- 1 se multiply karne se kuch nahi badalta, isliye loop 2 se shuru ho sakta hai.

### Brute force

Sabse shabdik idea hai har kram banao aur gino. 20 cousins ke liye ye 2.4 · 10^18 kram hain: koi computer inhe list nahi kar sakta.

Ek chhota "brute" niyam `ways(n) = n × ways(n − 1)` aur `ways(0) = 1` ko recursive function ki tarah use karta hai. Ye yahan sahi aur tez hai, par loop zyada seedha hai aur steps saaf dikhata hai.

### Optimal

Yahan key insight hai: **result ko 1 se shuru karo, aur 2, 3, ..., n se multiply karo.** 1 se shuru karna ek saath do kaam karta hai. Ye "abhi kuch multiply nahi hua" wali value hai, aur `n = 0` aur `n = 1` ka sahi jawab bhi, kyunki tab loop chalta hi nahi.

```python
def factorial(n):
    result = 1
    for i in range(2, n + 1):
        result *= i
    return result
```

Chalo 3 par haath se chalate hain, pehli line se shuru karke:

- `result = 1`.
- `i = 2`: `result = 1 · 2 = 2`.
- `i = 3`: `result = 2 · 3 = 6`.
- Loop `n = 3` par khatam. Hum 6 lautate hain.

Aur 0 par: `result = 1`, loop `range(2, 1)` khaali hai, aur hum 1 lautate hain. Koi alag `if` nahi chahiye.

> **Note:** C++ aur Java me `result` ka type hi sab tay karta hai. `long long result = 1;` 20! sambhaal leta hai. `int result = 1;` 13! par chupchaap ghoom jaata hai, aur program phir bhi compile hokar chalta hai.

Ek galat raasta jo dekhna chahiye: jaldi wala loop hai `for i in range(n + 1)`. Theek lagta hai, par iski pehli value `i = 0` hai, to pehla hi step `result = 0` kar deta hai, aur har jawab 0 print hota hai. **Seekh: jab loop multiply kare, to uski pehli value jaancho. 0 se multiply sab kuch mita deta hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `result` 1 se shuru hota hai, 0 se nahi? Haan.
- Kya loop 2 se shuru hota hai aur `n` ko shamil karta hai? Haan: `i <= n`.
- Kya `result` ek `long long` / `long` hai? Haan, taaki 20! fit ho.
- Kya `n = 0` par 1 print hota hai? Haan, loop chalta hi nahi.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: har multiplication, aur kya print hota hai.

[[visual:seating-dry-run]]

### Time complexity kya hai?

`factorial(n)`, `n − 1` multiplications karta hai, to ye `O(n)` hai, aur kul Time complexity `O(t · n)` hai. `n ≤ 20` ke saath ye har line ke liye zyada se zyada 19 steps hain.

### Space complexity kya hai?

`O(1)` extra, aur output ka text.

### Dilchasp observations

- Seema `n ≤ 20` random nahi hai: 20! sabse bada factorial hai jo 64 bits me aata hai.
- Gunaa ki shuruaati value 1 hai, jaise jod ki shuruaati value 0 hai. Dono wo value hain jo kuch nahi badalti.
- `0! = 1` koi alag niyam nahi jo yaad rakhna pade. Ye "1 se shuru karo, kuch multiply mat karo" se khud nikalta hai.

### Aam galtiyan

- Result ke liye `int` lena. 13! se aage har jawab galat hai.
- Loop 0 se shuru karna, jisse har jawab 0 hai.
- Result ko `n` se shuru karke neeche multiply karna. Ye `n ≥ 1` par chalta hai par `n = 0` par 0 deta hai.
- `i <= n` ki jagah `i < n` likhna, jo aakhri factor chhod deta hai.

### Edge cases jo hamare tests jaanchte hain

`n = 0` akela aur kai baar, `n = 1` aur 2, 12! (`int` me aane wala aakhri), 13! (pehla jo nahi aata), 20! (sabse bada jawab), 0 se 20 tak har `n` kram se, aur ek test me 10,000 lines.

### Interview follow-ups

- "Agar `n` 100 ho sake to?" Jawab me 158 digits hain. Bade numbers chahiye, ya jawab kisi number ke modulo me.
- "`n` cousins me se aage ki row ke liye 3 chunne ke kitne tareeke?" Wo `nCr` hai, jise lesson bina bade factorials ke banata hai.

**Reflection naye idea ko purane se jodta hai: factorial ek chalta hua gunaa hai, chalte hue jod ki tarah hi bana, bas 1 se shuru.**
