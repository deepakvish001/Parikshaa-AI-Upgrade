## Samasya

**Har coach code ek class hissa hai (`S`, `B`, `A`, `H` ya do letters `GN`), jiske baad 1 se 99 tak ka optional number aata hai. Har code ke liye class ka naam aur coach number print karo, aur number na ho to 0.**

```text
Input          Output
6              SLEEPER 12
S12            AC3 3
B3             GENERAL 0
GN             AC2 1
A1             FIRST 2
H2             GENERAL 4
GN4
```

`S12` me do digit ka number hai. `GN` me koi number hi nahi, isliye uska number 0 hai. `GN4` me do letter ka class hissa hai aur phir digit 4.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Ye revision problem hai, isliye statement auzaar ka naam nahi batata. Auzaar chunna bhi kaam ka hissa hai. Yahan ishaara hai "string ke andar likha number".

Chalo statement ko uske **key hisson** me todte hain:

- Har code ke **do hisse** hain: class hissa, phir digits.
- Class hissa **ek letter** hai, sirf `GN` ko chhodkar, jo **do letters** hai.
- Number wale hisse me **do digits**, **ek digit** ya **koi nahi** ho sakta hai.
- Hum class ka **naam** aur number ek normal integer ki tarah print karte hain, aur digits na hon to **0**.

Poora program hum khud likhte hain, to pehle uska dhaancha likh lete hain:

```cpp
int main() {
    // read t
    // for each code:
    //     find where the class part ends: 2 for GN, 1 otherwise
    //     turn the class part into its name
    //     turn the digits after it into a number (0 if there are none)
    //     print "name number"
    return 0;
}
```

### Input ke baare me sawaal

- Kya code ke andar space ho sakta hai? **Nahi**. Har code ek word hai, to use `cin >> code` ya `in.next()` se padh sakte hain.
- Code kin letters se shuru ho sakta hai? **Sirf S, B, A, H aur G**, aur G hamesha `GN` ki tarah aata hai.
- Kya number ke aage zero ho sakta hai, jaise `S05`? **Nahi**. Ye 1 se 99 tak normal likha hota hai.
- Kya code bina number ka ho sakta hai? **Haan**. Tab number 0 hai.

### Output ke baare me sawaal

- Har code ki ek line: naam, ek space, number.
- Kya number aage zero ke saath print hota hai? **Nahi**. `B3` se `AC3 3` print hota hai.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
B3    ->  AC3 3
```

**Kyun ye example?** Seedha case: ek letter, ek digit.

```text
S12   ->  SLEEPER 12
```

**Kyun ye example?** Do digits. Agar letter ke baad sirf ek character padha, to 12 ki jagah 1 milega.

```text
GN    ->  GENERAL 0
GN4   ->  GENERAL 4
```

**Kyun ye example?** Do letter wali class. Agar G ko class maano aur number index 1 se shuru karo, to "number" letter N se shuru hota hai. Aur akele `GN` me class hisse ke baad kuch hai hi nahi.

Kuch observations:

- Class hisse ke baare me ek hi sawaal hai: uski **length**. Code `G` se shuru ho to 2, warna 1. Ise `start` kaho: wo index jahan digits shuru hote hain.
- `start` se ant tak sab digits hain. Ho sakta hai ek bhi na ho.
- Digits ki string purane loop se number banti hai: `num = num * 10 + (c − '0')`. Agar loop ek baar bhi na chale, to `num` 0 hi rehta hai. Number na hone ka niyam bhi yahi hai.

### Brute force

Sirf 5 classes aur 100 sambhav numbers hain (koi nahi, ya 1 se 99). To hum har sambhav code bana kar apne code ko har ek se milaa sakte hain:

```python
for part, name in names:
    for num in range(0, 100):
        if code == part + (str(num) if num > 0 else ""):
            out.append(name + " " + str(num))
```

Ye sahi hai, aur ise kabhi sochna nahi padta ki number kahan shuru hota hai. Par ye har code par 500 string tulna karta hai, aur sirf isliye chalta hai kyunki codes ki list chhoti hai.

### Optimal

Code ko baayein se ek baar dekho:

1. `code[0]` agar `G` hai to `start = 2`, warna `start = 1`.
2. Class ka naam sirf `code[0]` se aata hai, kyunki har pehla letter ek hi class batata hai.
3. `num = 0`, phir `start` se ant tak har character ke liye: `num = num * 10 + (c − '0')`.

Chalo pehle sample par haath se chalate hain, code 0 se shuru karke:

- `S12`: `start = 1`, class `SLEEPER` hai. Digits `1`, `2`: `num = 1`, phir `num = 12`. `SLEEPER 12` print.
- `B3`: `start = 1`, `AC3`, `num = 3`.
- `GN`: `start = 2`, `GENERAL`. Code ki length 2 hai, to loop nahi chalta aur `num = 0`.
- `A1`: `AC2 1`. `H2`: `FIRST 2`.
- `GN4`: `start = 2`, `GENERAL`, ek digit, `num = 4`.

> **Note:** C++ me `stoi("")` 0 nahi lautata. Ye error phenkta hai aur program ruk jaata hai. Agar `stoi` ya `Integer.parseInt` use karo, to pehle jaancho ki kam se kam ek digit hai. Digit wale loop ko koi check nahi chahiye.

Ek galat raasta jo dekhna chahiye: jaldi ki pehli koshish hai `num = code[start] − '0'`, class ke baad ka ek character. Ye `B3`, `A1` aur `GN4` pass kar leta hai, to pehla test theek bhi lag sakta hai. Phir `S12` se `SLEEPER 1` print hota hai, aur `GN` string ke ant ke aage padhta hai. **Seekh: string me number ke kitne bhi digits ho sakte hain, zero bhi. Sab par loop chalao.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `start` sirf `GN` ke liye 2 hai? Haan, sirf `G` se shuru hone wale codes ke liye.
- Kya digit loop `start` se shuru hokar code ke ant par rukta hai? Haan.
- Kya bina digits wala code bina kisi alag case ke 0 deta hai? Haan, `num` 0 se shuru hota hai.
- Kya hum `'\n'` aur ek buffer se print karte hain, har line par `endl` nahi? Haan, `t` 50,000 tak ho sakta hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: har code, uski class ka naam aur uska number.

[[visual:train-coach-codes-dry-run]]

### Time complexity kya hai?

Har code me zyada se zyada 4 characters hain, to har code `O(1)` hai aur kul Time complexity `O(t)` hai.

### Space complexity kya hai?

Har code ke liye `O(1)` extra, aur output ka text, jo `O(t)` characters hai.

### Dilchasp observations

- Poori samasya bas ye hai: "number kahan shuru hota hai?". `start` sahi ho jaaye, to baaki characters chapter ka digit loop hai.
- `num` ko 0 se shuru karne se gayab number apne aap sambhal jaata hai.
- Class ka naam batane ke liye sirf pehla letter chahiye, kyunki koi do classes ek hi letter se shuru nahi hoti.

### Aam galtiyan

- Sirf ek digit padhna.
- `GN` ko class `G` aur phir number `N4` samajhna.
- Khaali string par `stoi` ya `parseInt` bulana.
- Digits ko text ki tarah aage zero ke saath print karna, ya number na hone par 0 bhoolna.

### Edge cases jo hamare tests jaanchte hain

Har class ke bina number wale codes, ek aur do digit ke saath `GN`, 0 par khatam hone wale do digit ke numbers (`B10`, `GN90`), sabse bada number 99, ek akela code, aur 50,000 codes.

### Interview follow-ups

- "Agar class capital letters ka koi bhi group ho sakta, jaise `SL` ya `2A`?" Loop se pehla digit dhoondho, aur letters ko naamon ki table me dekho.
- "Agar number `10^18` tak ho sakta to?" `num` ke liye `long long` / `long` lo; loop wahi rehta hai.

**Reflection naye idea ko purane se jodta hai: string me chhupa number usi `num * 10 + digit` loop se padhte hain jo humne bade number ke digits ke liye use kiya tha.**
