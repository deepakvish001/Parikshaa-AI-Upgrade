## Samasya

**Ek game ke har round me teen doston ko ek-ek score milta hai. Score negative bhi ho sakta hai. Har round ke liye teeno me se sabse bada score print karo, aur iske liye function `maxOfThree` ke andar function `maxOfTwo` ka use karo.**

```text
Input          Output
3              45
12 45 30       0
-5 0 -2        -7
-7 -7 -9
```

Round 1 me top score `45` hai. Round 2 me har score `0` ya usse chhota hai, isliye top `0` hai. Round 3 me do dost ka top score `-7` barabar hai, aur hum use ek hi baar print karte hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Jawab se data type aur edge cases tay hote hain, aur poochhne se dikhta hai ki tum sirf happy path nahi, poore input ke baare me sochte ho.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **rounds** milte hain, har line me ek.
- Har round me **theek teen scores** hain: `a`, `b` aur `c`.
- Har round ke liye hum **ek number print karte hain: sabse bada score**. Score print karna hai, dost ka naam nahi.
- Samasya **do functions** maangti hai: `maxOfTwo` aur `maxOfThree`. Yahi asli seekh hai. Ek function ek chhota kaam karta hai, aur bada function usi se banta hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
long long maxOfTwo(long long x, long long y) {
    // return the bigger of x and y
}

long long maxOfThree(long long a, long long b, long long c) {
    // return the biggest of a, b and c, using maxOfTwo
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai (numbers), bahar kya aata hai (ek number), aur kaun kise bulata hai.

### Scores ke baare me sawaal

- Kya score negative ho sakta hai? **Haan**. Girne par points kat'te hain, to `-5` ek normal score hai.
- Kya score zero ho sakta hai? **Haan**.
- Score kitna bada ho sakta hai? **-10^9 se 10^9 tak.** Ye 32-bit `int` me aa jaata hai, par hum `long long` (C++) aur `long` (Java) lete hain taaki aadat surakshit rahe.
- Kya do scores barabar ho sakte hain? **Haan**, aur teeno bhi.

> **Note:** "Kya negative ho sakta hai?" chhota sawaal lagta hai. Yahan ye code badal deta hai: agar jawab `0` se shuru karoge, to har wo round jisme sirf negative scores hain, galat `0` print karega.

### Output ke baare me sawaal

- Har round ke liye ek line, input ke kram me.
- Barabari (tie) par score ek hi baar print hota hai. Top score ek hi hai, chahe do dost ke paas ho.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
12 45 30   ->  45
```

**Kyun ye example?** Ye sabse aasan case hai: teen alag positive numbers, aur sabse bada beech me hai, to ye sirf "aakhri wala" nahi hai.

```text
-5 0 -2    ->  0
```

**Kyun ye example?** Isme zero aur negative numbers hain. Ye jawab ko `0` se shuru karne wali galti ko kismat se pakad leta hai: yahan jawab sach me `0` hai, isliye ek aur example chahiye.

```text
-7 -7 -9   ->  -7
```

**Kyun ye example?** Har score negative hai, aur do sabse bade scores barabar hain. Ye ek example ek saath do edge cases jaanchta hai: negative aur tie.

Haath se chalane ke liye hum aakhri example lenge. Ye chhota hai, isme tie hai aur negative bhi.

Kuch observations:

- Hume **teeno** scores dekhne hain. Top score kisi bhi jagah ho sakta hai.
- Tulna kis kram me ho, ye zaroori nahi; zaroori ye hai ki har score ek baar dekha jaaye.
- Agar `>` sahi tareeke se lagao, to tie koi alag case nahi: jab `x` aur `y` barabar hon, to dono me se koi bhi lautana sahi hai.

### Brute force

Sabse seedha idea: teeno scores ko ek list me daalo, sort karo, aur aakhri element le lo.

```python
def max_of_three(a, b, c):
    scores = sorted([a, b, c])
    return scores[-1]
```

Ye sahi hai, aur sirf teen numbers ke saath tez bhi. Par ye wo idea chhupa deta hai jo hume seekhna hai, aur zaroorat se zyada kaam karta hai: sort teeno numbers ko kram me lagata hai, jabki hume sirf sabse bada chahiye.

### Optimal

Pehle do numbers ki socho. `x` aur `y` me bada kaunsa, ye ek hi sawaal hai: kya `x > y`? Haan to `x`; nahi to `y`. Jab dono barabar hon, to `y` ki value wahi hai jo `x` ki, isliye jawab phir bhi sahi hai.

```python
def max_of_two(x, y):
    if x > y:
        return x
    return y
```

Ab teen numbers. Yahan key insight hai: **`a`, `b`, `c` me sabse bada = (`a` aur `b` me bada) aur `c` me bada.** Code me:

```python
def max_of_three(a, b, c):
    best = max_of_two(a, b)
    best = max_of_two(best, c)
    return best
```

Chalo `-7 -7 -9` par haath se chalate hain, pehli call se shuru karke:

- `max_of_two(-7, -7)`: kya `-7 > -7`? Nahi. `y` lautao, jo `-7` hai. To `best = -7`.
- `max_of_two(-7, -9)`: kya `-7 > -9`? Haan. `x` lautao, jo `-7` hai. To `best = -7`.
- `max_of_three` `-7` lautata hai, aur hum use print karte hain.

> **Note:** Call aur return ka peecha karo. `max_of_three` ruk jaata hai, `max_of_two` chalta hai, aur jo value wo lautata hai wo theek usi line par wapas aati hai jisne call kiya tha. Yahi "jaao aur wapas aao" function call hai.

Ek galat raasta jo dekhna chahiye: pehli koshish me log aksar likhte hain "agar `a` dono se bada hai to `a`; agar `b` dono se bada hai to `b`; warna `c`". Strict `>` ke saath round `9 9 1` ise tod deta hai: `a > b` false hai aur `b > a` bhi false, to code `c = 1` lautata hai. **Seekh: jab ek saath kai values ki tulna karo, to tie ke baare me socho. `maxOfTwo` se banane par ye masla aata hi nahi.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `maxOfTwo` **har raaste** par value lautata hai? Haan: ek `return` `if` ke andar, ek uske baad.
- Kya C++ aur Java me `long long` / `long` liya? Haan, taaki aadat surakshit rahe.
- Kya har round ke liye ek line print hoti hai? Haan.
- Kya saare `t` rounds padhe? Loop `t` baar chalta hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: har call, kya wapas aaya, aur kya print hua.

[[visual:three-scores-dry-run]]

### Time complexity kya hai?

Har round me do tulna hoti hain, to har round `O(1)` hai aur kul time complexity `O(t)` hai. Input padhna bhi `O(t)` hai.

### Space complexity kya hai?

Logic ke liye `O(1)` extra. Hum output ka text rakhte hain, jo `O(t)` characters hai.

### Dilchasp observations

- `maxOfTwo` jaisa chhota function **dobara use** ho sakta hai. `maxOfThree` use do baar bulata hai; `maxOfFour` teen baar bulaayega.
- Samasya ko functions me todne se tie wala case gayab ho gaya. Humne tie ke liye alag `if` kabhi nahi likha.
- Brute force (sort) yahan theek hai, par zaroorat se zyada kaam karta hai. "Mujhe sach me kya chahiye?" poochhna achhi aadat hai.

### Aam galtiyan

- Jawab ko `0` se shuru karna. Jab har score negative ho, ye fail hota hai.
- `c` se tulna bhool jaana. Code kai tests pass karta hai aur tab fail hota hai jab top score `c` ho.
- "Dono se bada" wale check me strict `>` lagana, jo tie par fail hota hai.
- C++ function me `return` bhool jaana. Program compile ho sakta hai aur kachra print kar sakta hai.

### Edge cases jo hamare tests jaanchte hain

Teeno scores negative, teeno barabar, top score teeno me se har jagah par, zero top score, sabse bada aur sabse chhota allowed value, aur 20,000 rounds wala lamba input.

### Interview follow-ups

- "`n` numbers me sabse bada kaise nikaaloge?" Ek chalta hua `best` rakho aur har naye number ke liye `maxOfTwo(best, next)` bulao.
- "Kya doosra sabse bada bhi nikaal sakte ho?" Do variables rakho, aur tie ke baare me phir socho.

**Reflection naye idea ko purane se jodta hai: jo loop chalta hua maximum rakhta hai, wo bas baar-baar bulaya gaya `maxOfTwo` hai.**
