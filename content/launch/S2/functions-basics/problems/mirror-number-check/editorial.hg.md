## Samasya

**Pass number mirror number hai agar wo dono taraf se ek jaisa padha jaaye. 0 se 4·10^9 ke beech ke `t` numbers me se har ek ke liye `YES` ya `NO` print karo, function `reverseNumber(n)` aur use bulane wale function `isMirror(n)` ki madad se.**

```text
Input          Output
3              YES
121            NO
10             YES
0
```

`121` ulta `121` hai: YES. `10` ulta `01` hai, jo number `1` hai: NO. `0` ulta `0` hai: YES.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Digit wali samasya me hamesha `0` ke baare me, end ke zeros ke baare me, aur number aur uska reverse kitna bada ho sakta hai, ye poochho.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **pass numbers** milte hain, har line me ek.
- Har number **0 aur 4·10^9 ke beech** hai, bina aage ke zeros ke likha hua.
- Har number ke liye hum **`YES` ya `NO`** print karte hain, capital letters me.
- Mirror number **apne hi reverse ke barabar** hota hai. Isse "padhne" ka sawaal numbers ka sawaal ban jaata hai, jiska jawab hum `%` aur `/` se de sakte hain.
- Samasya **teen functions** maangti hai: `reverseNumber` reverse banata hai, `isMirror` tulna karta hai, `solve` ek test case sambhalta hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain:

```cpp
long long reverseNumber(long long n) {
    // return n with its digits in the opposite order
}

bool isMirror(long long n) {
    // return true if n is equal to its reverse
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai (ek number), bahar kya aata hai (ek number, phir true ya false), aur `isMirror`, `reverseNumber` ko bulata hai.

### Number ke baare me sawaal

- Kya `n` 0 ho sakta hai? **Haan**, aur 0 mirror number hai.
- Kya `n` ke end me 0 ho sakta hai? **Haan**, jaise 10 ya 1210.
- Kya koi mirror number 0 par khatam ho sakta hai? **Sirf 0 khud.** Number me aage zeros nahi hote, to agar wo 0 par khatam ho, uska reverse chhota ho jaata hai.
- `n` kitna bada ho sakta hai? **4·10^9 tak.** Ye pehle hi 2147483647 se zyada hai, jo sabse bada 32-bit `int` hai.
- Reverse kitna bada ho sakta hai? **Lagbhag 10^10**, jaise 1999999999 ka reverse 9999999991 hai.

> **Note:** Size wala sawaal data type tay karta hai. `n` aur `rev` dono C++ me `long long` aur Java me `long` hone chahiye. `int` ke saath program compile bhi hota hai aur chalta bhi hai, aur bina kisi warning ke galat jawab deta hai.

### Output ke baare me sawaal

- Har number ke liye ek line, input ke kram me.
- `YES` aur `NO` capital letters me, line par aur kuch nahi.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
121   ->  YES
```

**Kyun ye example?** Ye ek se zyada digit wala sabse aasan mirror hai. Iska reverse yahi hai, to "mirror matlab apne reverse ke barabar" wala idea turant dikhta hai.

```text
10    ->  NO
```

**Kyun ye example?** Ye 0 par khatam hota hai. Digits se bana iska reverse `0 * 10 + 1 = 1` hai, aur `1`, `10` nahi hai. Ye dikhata hai ki end ke zeros bhi ginte hain.

```text
0     ->  YES
```

**Kyun ye example?** "Jab tak `n > 0`" wala loop 0 ke liye kabhi nahi chalta, to `rev` 0 hi rehta hai. Hume jaanchna hai ki tab bhi sahi jawab aata hai, aur aata hai: `0 == 0`.

Haath se chalane ke liye hum ye teeno lenge. Saath me ye ek normal mirror, ek end ka zero, aur number 0 dhak lete hain.

Kuch observations:

- `n % 10`, `n` ka **aakhri digit** hai, aur `n / 10` aakhri digit **hata** deta hai. Dono hum S1 me digit sum aur reverse ke liye use kar chuke hain.
- Digit `d` ko `rev` ke end me lagane ke liye `rev = rev * 10 + d` karte hain.
- Agar hum `n` ke end se digits nikaalein aur har ek ko `rev` ke end me lagayein, to jo digit pehle nikla wo `rev` me sabse aage aata hai. Yahi to reverse hai.

### Brute force

Sabse seedha idea: number ko text me likho aur us text ko ulte padhe hue text se milao.

```python
def is_mirror(n):
    s = str(n)
    return s == s[::-1]
```

Ye sahi hai. Par isme strings lagti hain, jo is chapter me abhi nahi padhi, aur ye wo digit wala idea chhupa deta hai jiska hume abhyaas karna hai. C ya C++ me number ko text banane ke liye aur code bhi lagta hai. To chalo jawab sirf numbers se banate hain.

### Optimal

**Key insight: mirror number wo number hai jo apne reverse ke barabar ho, aur reverse digit-dar-digit banaya ja sakta hai.**

```python
def reverse_number(n):
    rev = 0
    while n > 0:
        digit = n % 10
        rev = rev * 10 + digit
        n //= 10
    return rev


def is_mirror(n):
    return reverse_number(n) == n
```

Dhyan do ki `reverse_number` apni copy wala `n` badalta hai. `is_mirror` wala `n` waisa hi rehta hai, isliye tulna asli number se hoti hai.

Chalo haath se chalate hain, pehle number se shuru karke:

- `reverse_number(121)`: digit `1`, rev `1`, n `12`. Digit `2`, rev `12`, n `1`. Digit `1`, rev `121`, n `0`. `121` lautao. Kya `121 == 121`? Haan: `YES`.
- `reverse_number(10)`: digit `0`, rev `0`, n `1`. Digit `1`, rev `1`, n `0`. `1` lautao. Kya `1 == 10`? Nahi: `NO`.
- `reverse_number(0)`: `0 > 0` false hai, loop kabhi nahi chalta. `0` lautao. Kya `0 == 0`? Haan: `YES`.

Ek galat raasta jo dekhna chahiye: Java me pehli koshish me log aksar `int rev = 0` likhte hain. `3000000003` aazmao. Asli reverse `3000000003` hai, par `int` sirf `2147483647` tak rakh sakta hai, to `rev` ghoom kar negative number ban jaata hai. Koi error nahi dikhta. Tulna fail hoti hai aur program asli mirror ke liye `NO` print karta hai. **Seekh: type chunne se pehle poochho ki result kitna bada ho sakta hai, sirf input nahi.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `rev` ko `reverseNumber` ke **andar** 0 kiya, taaki har call naye sire se shuru ho? Haan.
- Kya loop har baar ek digit hatata hai (`n = n / 10`)? Haan, isliye ye hamesha khatam hota hai.
- Kya `n` aur `rev` dono 64-bit hain? Haan: C++ me `long long`, Java me `long`.
- Kya `isMirror` asli `n` se tulna karta hai, badli hui copy se nahi? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: har digit jo `rev` me jaata hai, aur `solve` kya print karta hai.

[[visual:mirror-number-dry-run]]

### Time complexity kya hai?

`reverseNumber` har digit ke liye ek baar chalta hai, aur number me zyada se zyada 10 digits hain. To har number `O(digits)` hai, jo yahan `O(1)` hai, aur kul time complexity `O(t)` hai.

### Space complexity kya hai?

`O(1)` extra: sirf `rev`, `digit` aur `n` ki ek copy. Output ka text `O(t)` characters hai.

### Dilchasp observations

- `reverseNumber` ek **dobara use hone wala auzaar** hai. Wahi function "number ulta karo" aur "kya ye mirror hai?" dono ka jawab deta hai.
- Function ko `n` ki apni copy milti hai, isliye `reverseNumber` ke andar `n` badalne se bulane wale ka `n` nahi badalta.
- Variable ka type us sabse badi value par tay hota hai jo wo **rakhega**, aur yahan reverse input se bada hai.

### Aam galtiyan

- `rev` ko 32-bit `int` me banana. Tab 2147483647 se upar ke mirrors `NO` print karte hain.
- "0 par khatam, to NO" wala shortcut lagana aur bhool jaana ki 0 YES hai.
- Reverse se pehle end ke zeros hata dena, jisse 10, 1 ban jaata hai aur `YES` print hota hai.
- Reverse ko badle hue `n` se milana, jo loop ke baad 0 hai.

### Edge cases jo hamare tests jaanchte hain

0, ek digit wale numbers, 0 par khatam hone wale numbers (10, 100, 1210, 1000000000), 2147483647 ke theek neeche aur theek upar ke mirrors, sabse bada number 4000000000, sabse bada mirror 3999999993, aur 5·10^4 numbers wale lambe inputs.

### Interview follow-ups

- "Kya poora reverse banaye bina mirror check kar sakte ho?" Sirf aadhe digits ulte karo aur dono aadhe hisson ko milao.
- "1 se 10^6 tak kitne mirror numbers hain?" Har number test karne ki jagah unhe unke pehle aadhe hisse se banao.

**Reflection naye idea ko purane se jodta hai: `isMirror` bas S1 ka reverse-a-number wala loop hai, ek function me rakha hua aur asli number se milaya hua.**
