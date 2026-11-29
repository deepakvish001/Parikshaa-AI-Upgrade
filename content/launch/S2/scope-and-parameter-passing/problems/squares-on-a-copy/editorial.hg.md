## Samasya

**Errors ki ek list di hai. Use print karo, phir har error ka square, phir list dobara. Squares banane wala function ek nayi list lautaye aur original ko na badle.**

```text
Input              Output
6                  3 -4 0 7 -1 2
3 -4 0 7 -1 2      9 16 0 49 1 4
                   3 -4 0 7 -1 2
```

Har error ka square hota hai: `-4 * -4 = 16`. Teesri line pehli jaisi hai, jo saabit karti hai ki function ne register ko nahi chhua.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. "Kya main input badal sakta hoon?" sabse achhe sawaalon me se ek hai. Yahan jawab **nahi** hai, aur yahi jawab poore function ki shakal tay karta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` errors ki **ek list** `a` milti hai.
- Function squares ke saath usi size ki **nayi list lautata** hai.
- Original list ko **jaisi thi waisi rehna** hai. `main` call ke baad use doosri baar print karta hai, isliye koi bhi badlaav line 3 par dikh jaata hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain:

```cpp
vector<long long> squaredCopy(const vector<long long>& a) {
    vector<long long> b(a.size());
    // fill b from a
    return b;
}
```

Parameter dekho: `const vector<long long>& a`. `&` ka matlab hai vector function me **copy nahi hota**. `const` ka matlab hai function **vaada karta hai ki use nahi badlega**; agar galti se `a[i] = ...` likha, to program compile hi nahi hoga. C++ me "sirf padhna" kehne ka ye sabse surakshit tareeka hai.

Java me arrays ke liye `const` nahi hota. Java method ko **reference** ki copy milti hai, caller ke dabbon ki taraf ek teer. Isliye method ke andar `a[i] = a[i] * a[i]` caller ka array badal deta hai. Hume bas `a` me kabhi likhna nahi hai.

### Errors ke baare me sawaal

- Kya error negative ho sakta hai? **Haan**. Negative ka square positive hota hai: `-4 * -4 = 16`.
- Kya error zero ho sakta hai? **Haan**, aur uska square `0` hai.
- Square kitna bada ho sakta hai? **`10^5 * 10^5 = 10^10` tak.** Ye 2^31 − 1 se zyada hai, isliye squares ko `long long` (C++) ya `long` (Java) chahiye.
- Kya errors repeat ho sakte hain? **Haan**. Hum har value ko uski apni jagah print karte hain.

### Output ke baare me sawaal

- Teen lines, har line me `n` numbers aur single spaces.
- Line 1 aur line 3 barabar honi chahiye. Agar nahi hain, to function ne `a` badla.

> **Note:** Call ke baad input ko phir se print karne wala test us function ko pakadne ka aasan aur mazboot tareeka hai jo wo cheez badal deta hai jise use sirf padhna tha. Apni debugging ke liye ise yaad rakho.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
1 2 3    ->  1 4 9
```

**Kyun ye example?** Ye sabse aasan case hai: chhote positive numbers. Squares dimaag me hi jaanch sakte hain.

```text
-2 0 2   ->  4 0 4
```

**Kyun ye example?** Ek negative aur uska positive judwa ek hi square dete hain, aur `0` `0` hi rehta hai. Ye signs jaanchta hai.

```text
3 -4 0 7 -1 2   ->  9 16 0 49 1 4
```

**Kyun ye example?** Isme positive, negative aur zero values mili hain, aur ye itna lamba hai ki original ka bach jaana dikhe. Haath se chalane ke liye yahi lenge.

Kuch observations:

- Har square sirf **ek** value par nirbhar hai, isliye list par ek pass kaafi hai.
- Squares ke liye hume dabbon ka **doosra set** chahiye. Agar squares `a` me likhe, to originals chale gaye.
- Nayi list ka **size** `a` jitna hi hai, isliye use loop se pehle bana sakte hain.

### Brute force

Sabse seedha idea function chhod deta hai: list par chalte hue har `x * x` print karo.

```python
print(" ".join(str(x * x) for x in a))
```

Ye sahi hai aur teeno sahi lines print karta hai. Par ye squares ki list kabhi nahi banata. Lab report ko wo list ek value ki tarah chahiye jise rakha aur aage bheja ja sake, aur samasya ek aisa function maangti hai jo use lautaye.

### Optimal

Usi size ki nayi list `b` banao, use `a` se bharo, aur lautao:

```python
def squared_copy(a):
    b = [0] * len(a)
    for i in range(len(a)):
        b[i] = a[i] * a[i]
    return b
```

Chalo `3 -4 0 7 -1 2` par haath se chalate hain, index 0 se shuru karke:

- `b = [0, 0, 0, 0, 0, 0]`: chhe naye dabbe.
- index 0: `b[0] = 3 * 3 = 9`. `a[0]` abhi bhi `3` hai.
- index 1: `b[1] = -4 * -4 = 16`. `a[1]` abhi bhi `-4` hai.
- index 2: `b[2] = 0`.
- index 3: `b[3] = 49`.
- index 4: `b[4] = 1`.
- index 5: `b[5] = 4`.

Function `b = 9 16 0 49 1 4` lautata hai, aur `a` abhi bhi `3 -4 0 7 -1 2` hai.

Ek galat raasta jo dekhna chahiye: Java me pehli koshish aksar `long[] b = a;` likhti hai aur phir `b` bharti hai. Ye copy jaisa dikhta hai. Hai nahi. Array variable dabbon ki taraf ek **teer** rakhta hai, aur `b = a` sirf teer copy karta hai. Ab `b` aur `a` **unhi chhe dabbon** ki taraf ishaara karte hain, isliye `b[0] = 9` se `a[0]` bhi `9` ho jaata hai. Teesri line squares print karti hai. **Seekh: naye dabbe chahiye to unhe `new long[a.length]` se maangna padta hai. Array variable copy karne se dabbe kabhi copy nahi hote.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `b` ek **naya** array hai (`vector<long long> b(a.size())`, `new long[a.length]`, `[0] * len(a)`)? Haan.
- Kya loop `a` se sirf **padhta** hai? Haan, har likhai `b` me jaati hai.
- Kya squares 64-bit hain? Haan.
- Kya function `b` lautata hai, `a` nahi? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par dono lists dekhte hain: `b` box-dar-box bharti hai jabki `a` waisi hi rehti hai.

[[visual:squares-copy-dry-run]]

### Time complexity kya hai?

Har value par `O(1)` kaam wala ek pass, to time complexity `O(n)` hai.

### Space complexity kya hai?

Nayi list `b` ke liye `O(n)` extra. Original ko surakshit rakhne ki yahi keemat hai, aur yahan yahi samasya ka maqsad hai.

### Dilchasp observations

- "Naya array lautao" aur "array ko usi jagah badlo" do alag vaade hain. Signature ko batana chahiye ki function kaunsa vaada karta hai: `const vector<long long>&` aur ek return value kehte hain "main sirf padhta hoon".
- Java me signature "sirf padhna" nahi keh sakta, isliye vaada tumhare code me rehta hai: kabhi `a[i] = ...` mat likho.
- Square karne se sign chala jaata hai, isliye `-5` aur `5` ka square ek hi hai. Aisa function jo jaankari kho deta hai, original ko rakhne ki ek aur wajah hai.

### Aam galtiyan

- Squares `a` me likhna aur `a` lautana.
- Java me `long[] b = a;` (ya Python me `b = a`): doosra naam, copy nahi.
- `int` me square karna. `46341 * 46341` hi overflow ho jaata hai.
- `b` lautana bhool jaana, to caller ko khaali ya zero list milti hai.

### Edge cases jo hamare tests jaanchte hain

Akela `0`, akeli negative value, saare zero, ek jaise square wali values, `46340` aur `46341` (`int` me aane wala aakhri square aur na aane wala pehla), `100000` aur `-100000`, aur `2·10^4` values wali lambi lists.

### Interview follow-ups

- "Ise usi jagah karo, aur batao kya kho rahe ho." Tab `a` me squares honge aur signs hamesha ke liye chale jaayenge.
- "Squares sorted lautao." Kyunki `a` waisa hi rehna chahiye, nayi list `b` ko sort karo, `a` ko kabhi nahi.

**Reflection naye idea ko purane se jodta hai: array variable sirf ek teer hai, isliye asli copy hamesha naye dabbon se shuru hoti hai.**
