## Samasya

**Bacteria ki ek dish `s` cells se shuru hoti hai aur har ghante double hoti hai. Har dish ke liye `h` ghante baad cells ki ginti print karo, jo `s * power(2, h)` hai, aur iske liye loop se bana apna function `power(base, exp)` use karo.**

```text
Input      Output
3          40
5 3        7
7 0        16
1 4
```

Dish 1: 5 cells pehle 10, phir 20, phir 3 ghante baad 40 ban jaate hain. Dish 2: 0 ghante baad kuch nahi badla, isliye 7, 7 hi rehta hai. Dish 3: ek cell 2, 4, 8 aur phir 16 ban jaata hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan do sawaal sabse zaroori hain: "kya `h` 0 ho sakta hai?" aur "jawab kitna bada ho sakta hai?". Pehla loop ki shuruaat tay karta hai, doosra data type.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **dishes** milti hain, har line me ek, har ek ke saath `s` aur `h`.
- Ginti har ghante **double** hoti hai, to `h` ghante baad ye `s` guna 2 hai, jise `h` baar khud se guna kiya gaya.
- Har dish ke liye hum **ek number print karte hain**: `h` ghante baad ki ginti.
- Samasya **ek function** maangti hai, `power(base, exp)`, jo **loop** se likha ho, library ka `pow` nahi. Yahi asli seekh hai: ek chhota auzaar banao aur phir use use karo.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
long long power(long long base, int exp) {
    // return base multiplied by itself exp times
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai (ek base aur ek ginti), bahar kya aata hai (ek bada number), aur `main` ise `power(2, h)` ki tarah bulayega.

### Input ke baare me sawaal

- Kya `s` 0 ho sakta hai? **Nahi**. Har dish kam se kam 1 cell se shuru hoti hai.
- Kya `h` 0 ho sakta hai? **Haan**. Tab jawab khud `s` hai, to `power(2, 0)` ko 1 hona chahiye.
- `h` kitna bada ho sakta hai? **59 tak**, kyunki `s` kam se kam 1 hai aur 2^60 pehle hi 10^18 se zyada hai.
- `s` kitna bada ho sakta hai? **10^18 tak**, jab `h` 0 ho.

### Output ke baare me sawaal

- Jawab kitna bada ho sakta hai? **10^18 tak.** 32-bit `int` lagbhag 2·10^9 par ruk jaata hai, isliye hume C aur C++ me `long long` aur Java me `long` chahiye. Dono lagbhag 9.2·10^18 tak rakhte hain, to `s * power(2, h)` kabhi overflow nahi hota.
- Kya `double` use kar sakte hain? **Nahi**. `double` sirf lagbhag 15 ya 16 digits rakhta hai, aur hamare jawab me 19 tak digits hain.
- JavaScript ka kya? `Number` bhi ek `double` hai, sirf 2^53 tak exact, isliye hum `BigInt` lete hain.

> **Note:** "64 bits me aa jaata hai" aur "double me aa jaata hai" do alag waade hain. `double` 10^18 ko lagbhag rakh sakta hai, par 999999999999999999 ko theek-theek nahi.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
5 3    ->  5 * 2 * 2 * 2 = 40
```

**Kyun ye example?** Ye seedha case hai: chhote numbers, teen baar double, aur har ghanta dimaag me jaanch sakte hain.

```text
7 0    ->  7
```

**Kyun ye example?** Zero ghante. Ye jaanchta hai ki `power(2, 0)` 1 hai aur hamara loop zero baar chal sakta hai.

```text
1 31   ->  2147483648
```

**Kyun ye example?** Ye 2^31 hai, sabse bade 32-bit `int` se ek zyada. Jo code power ko `int` me rakhta hai, wo theek yahin tootta hai.

Haath se chalane ke liye hum pehle example ka `power(2, 3)` lenge. Ye chhota hai, aur dikhata hai ki loop ko kitni baar chalna hai.

Kuch observations:

- **`h` ghante tak har ghante 2 se guna karna, ek baar 2^h se guna karne jaisa hi hai.** To jawab `s * power(2, h)` hai.
- `base^exp` banane ke liye hum **1** se shuru karte hain, `base` se nahi. 1 wo number hai jo guna ko nahi badalta.
- Loop ko **theek `exp` baar** chalna hai: ek kam nahi, ek zyada nahi.
- `exp` zyada se zyada 59 hai, to loop bahut chhota hai.

### Brute force

Sabse seedha idea: `main` ke andar dish ko ghanta-dar-ghanta follow karo:

```python
cells = s
for hour in range(h):
    cells = cells * 2
```

Ye sahi hai, aur yahan tez bhi hai. Par "kisi cheez ko khud se kai baar guna karo" wala idea ab isi ek samasya me fans gaya. Agli baar jab 3^5 ya 10^9 chahiye, to loop phir se likhna padega.

### Optimal

Chalo us idea ko ek auzaar me nikaalte hain. **Key insight: `power(base, exp)` ek result me, jo 1 se shuru hota hai, `base` ko `exp` baar guna karta hai; phir jawab bas `s * power(2, h)` hai.**

```python
def power(base, exp):
    result = 1
    for _ in range(exp):
        result *= base
    return result
```

Chalo `power(2, 3)` ko haath se chalate hain, pehle round se shuru karke:

- Loop se pehle, `result = 1`.
- Round 1: `result = 1 * 2 = 2`.
- Round 2: `result = 2 * 2 = 4`.
- Round 3: `result = 4 * 2 = 8`. Loop 3 baar chal chuka, to ruk jaata hai.
- `power` 8 lautata hai, aur `main` `5 * 8 = 40` print karta hai.

Aur `power(2, 0)`: loop zero baar chalta hai, `result` 1 hi rehta hai, aur jawab `7 * 1 = 7` hai. 1 se shuru karne par zero wala case muft me mil gaya.

> **Note:** Kisi loop par bharosa karne se pehle ek chhote case par uske rounds gino. `power(2, 3)` me tumhe theek teen guna dikhne chahiye.

Ek galat raasta jo dekhna chahiye: loop ko `for i in range(1, exp)` likh do, kyunki "powers 1 se shuru hoti hain". Ye sirf `exp - 1` baar chalta hai, to `power(2, 3)` 4 deta hai aur dish 40 ki jagah 20 dikhati hai. Ulti galti, C++ me `i <= exp`, `exp + 1` baar chalti hai aur har jawab double kar deti hai, `h = 0` par bhi. **Seekh: 0 se `< exp` tak chalne wala loop theek `exp` baar chalta hai. Ginti ek chhote case par jaancho.**

Doosra galat raasta: loop chhod do aur library ka `pow(2, h)` use karo. Ye `double` lautata hai. `s = 999999999999999999` aur `h = 0` ke liye guna round hokar 10^18 ban jaata hai, aur print hui ginti 1 se galat hai. **Seekh: lagbhag 10^15 se upar ke exact poore number wale jawab ke liye poore number wale types par hi raho.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `result` **1** se shuru hota hai? Haan.
- Kya loop **theek `exp` baar** chalta hai? Haan: 0 se, jab tak `i < exp`.
- Kya `result` aur return type `long long` / `long` hain (ya JavaScript me `BigInt`)? Haan.
- Kya code me kahin `pow` ya `double` hai? Nahi.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam loop ginne aur type chunne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain: `power` ke andar har guna, aur har print hui ginti.

[[visual:bacteria-dry-run]]

### Time complexity kya hai?

`power(2, h)` `h` guna karta hai, aur `h` zyada se zyada 59 hai, to har dish `O(h)` hai. Kul time complexity `O(t · h)` hai, jo zyada se zyada lagbhag 1.2·10^6 kadam hai.

### Space complexity kya hai?

`O(1)` extra: `power` sirf `result` aur loop counter rakhta hai. Output ka text `O(t)` lines hai.

### Dilchasp observations

- 1 se shuru karna sirf powers ki trick nahi hai. Sum 0 se aur guna 1 se isi wajah se shuru hota hai: ye kuch nahi badalte.
- `power` ko bacteria ke baare me kuch nahi pata. Yahi function us message ke liye 3^4 deta hai jise har insaan 3 doston ko forward karta hai, ya kisi badi limit ke liye 10^9.
- Jawab hamesha fit hota hai, kyunki samasya waada karti hai ki `s * 2^h ≤ 10^18`. Is waade ke bina hume overflow jaanchna padta.

### Aam galtiyan

- `range(1, exp)` ya `i <= exp`: loop ek baar kam ya ek baar zyada chalta hai.
- Power ko `int` me rakhna: 31 aur usse upar ke har `h` par galat.
- `pow` ya `double` use karna: badi ginti ke aakhri digits kho jaate hain.
- JavaScript me `Number` use karna: 2^53 ke upar aakhri digits kho jaate hain.

### Edge cases jo hamare tests jaanchte hain

`h = 0`, `h = 59`, `int` ki had ke upar ki pehli powers (2^31 aur 2^32), theek 10^18 ke barabar jawab, `s` ki badi odd values jo `double` me theek se nahi aati, aur sabse badi allowed ginti wali 20,000 dishes.

### Interview follow-ups

- "Agar `h` 10^9 tak ho sake to?" Tab loop bahut dheema hai. Har kadam par base ka square karo aur exponent aadha karo, jisme sirf lagbhag 30 round lagte hain.
- "Agar jawab 10^18 se aage ja sake to?" Use kisi number ke modulo me print karo, ya har guna se pehle jaancho ki `result` bahut bada to nahi.

**Reflection naye idea ko purane se jodta hai: S1 ka 0 se jodne wala loop aur yahan ka 1 se guna karne wala loop ek hi pattern hain, aur ab uska ek naam hai jise tum bula sakte ho.**
