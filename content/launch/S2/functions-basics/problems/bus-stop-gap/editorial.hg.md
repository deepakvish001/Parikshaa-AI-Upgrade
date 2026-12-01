## Samasya

**Ek highway par do bus stops km markers `x` aur `y` par hain, jo depot se naape gaye hain. Depot ke pashchim wale markers negative hain. Har ticket ke liye dono stops ke beech ki doori print karo, aur iske liye apna function `absDiff(x, y)` likho.**

```text
Input       Output
3           7
12 5        11
-4 7        0
-6 -6
```

Marker `12` se marker `5` tak `7` km hai. `-4` (depot ke pashchim) se `7` (depot ke poorab) tak `4 + 7 = 11` km hai. Ek hi marker wale do stops `0` km door hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan do sawaal sabse zaroori hain: "kya jawab negative ho sakta hai?" aur "wo kitna bada ho sakta hai?".

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **tickets** milte hain, har line me ek.
- Har ticket me **do markers** hain, `x` aur `y`. Koi bhi **negative, zero ya positive** ho sakta hai.
- Har ticket ke liye hum **ek number print karte hain: doori**. Doori **kabhi negative nahi** hoti.
- Samasya ek function `absDiff(x, y)` maangti hai, aur library ka `abs` bulaane ki jagah hume **`if` khud likhna hai**. Ek baar haath se likhne par saaf dikhta hai ki `abs` kya karta hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
long long absDiff(long long x, long long y) {
    // return the distance between x and y (never negative)
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai (do markers), bahar kya aata hai (ek doori), aur ye ki `x` aur `y` ka kram badalne se jawab nahi badalna chahiye.

### Markers ke baare me sawaal

- Kya marker negative ho sakta hai? **Haan**. Depot ke pashchim ka har stop negative hai.
- Kya marker zero ho sakta hai? **Haan**. Wo khud depot hai.
- Marker kitna bada ho sakta hai? **-2·10^9 se 2·10^9 tak.** Har marker akela 32-bit `int` me aa jaata hai, jo `2147483647` tak jaata hai.
- Kya `x` aur `y` barabar ho sakte hain? **Haan**. Tab doori `0` hai.
- Kya `x` hamesha chhota hota hai? **Nahi**. Pehla stop doosre ke poorab me bhi ho sakta hai aur pashchim me bhi.

### Output ke baare me sawaal

- Kya jawab negative ho sakta hai? **Nahi**. `-7` km doori ka koi matlab nahi.
- Wo kitna bada ho sakta hai? **4·10^9 tak.** `-2·10^9` se `2·10^9` tak `4000000000` km hai. Ye `int` me **nahi** aata.

> **Note:** Inputs `int` me aa jaate hain par jawab nahi aata. Ye aasani se chhoot jaata hai: hum input ki range dekhte hain, befikr ho jaate hain, aur bhool jaate hain ki ulte sign wale do bade numbers ko ghataane se aur bada number banta hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
12 5   ->  7
```

**Kyun ye example?** Ye sabse aasan case hai: dono stops depot ke poorab me, aur pehla wala bada hai, isliye seedha `x - y` hi chal jaata hai.

```text
-4 7   ->  11
```

**Kyun ye example?** Stops depot ke alag-alag taraf hain, aur pehla wala chhota hai. Seedha `x - y` `-11` deta hai, isliye ye chhoota hua sign check pakad leta hai.

```text
-2000000000 2000000000   ->  4000000000
```

**Kyun ye example?** Ye sabse badi mumkin doori hai. Ye `int` ki hadd ke paar hai, isliye ye overflow pakad leta hai.

Haath se chalane ke liye hum pehla sample lenge: `12 5`, `-4 7`, `-6 -6`. Isme aasan case, alag-alag taraf wala case aur barabar wala case teeno hain.

Kuch observations:

- Number line par do points ke beech ki doori **bade me se chhota ghatao** hai.
- Dono stops ka kram zaroori nahi: `absDiff(12, 5)` aur `absDiff(5, 12)` dono `7` hain.
- `x - y` aur `y - x` ek hi number hain, bas sign ulta. Inme se theek ek negative nahi hota.
- Agar `x == y`, to dono `0` hain, isliye koi bhi sahi hai.

### Brute force

Sabse seedha idea waise chalna hai jaise bus chalti hai: chhote marker se shuru karo aur bade marker tak pahunchne tak km-dar-km gino.

```python
def abs_diff(x, y):
    lo = min(x, y)
    hi = max(x, y)
    steps = 0
    while lo < hi:
        lo += 1
        steps += 1
    return steps
```

Ye sahi hai. Par jab stops `4·10^9` km door hon, to ek ticket ke liye loop chaar arab baar chalta hai. Bahut dheema. Ghataana wahi ginti ek kadam me kar deta hai.

### Optimal

Chalo observation ka seedha use karte hain: **bade marker me se chhota marker ghatao.** Ek `if` tay karta hai ki bada kaunsa hai:

```python
def abs_diff(x, y):
    if x > y:
        d = x - y
    else:
        d = y - x
    return d
```

Jab `x == y` ho, to `else` wala hissa chalta hai aur `0` deta hai. To barabar wale case ke liye alag code nahi chahiye.

Chalo pehle sample par haath se chalate hain, ticket index 0 se shuru karke:

- `abs_diff(12, 5)`: kya `12 > 5`? Haan. `d = 12 - 5 = 7`. `7` print karo.
- `abs_diff(-4, 7)`: kya `-4 > 7`? Nahi. `d = 7 - (-4) = 11`. `11` print karo.
- `abs_diff(-6, -6)`: kya `-6 > -6`? Nahi. `d = -6 - (-6) = 0`. `0` print karo.

Output hai `7`, `11`, `0`, bilkul expected jaisa.

> **Note:** C++ aur Java me `x` aur `y` ka type hi `x - y` ka type tay karta hai. Agar `x` aur `y` `int` hain, to ghataana 32 bits me hota hai aur overflow ho sakta hai, chahe function `long long` lautaye. Isliye **parameters** bhi 64-bit hone chahiye.

Ek galat raasta jo dekhna chahiye: pehli koshish aksar bas `return x - y;` hoti hai. Ye `12 5` pass karta hai, aur bahut log wahin ruk jaate hain. `-4 7` par ye `-11` print karta hai. **Seekh: jab kisi value ka matlab ho, jaise doori, to poochho ki wo matlab kaunsi range allow karta hai. Doori kabhi negative nahi hoti, isliye code ko aisa banana padega.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `absDiff` **har raaste** par value lautata hai? Haan: `d` dono hisson me set hota hai, aur ek `return` uske baad aata hai.
- Kya C++ aur Java me `x`, `y` aur result 64-bit hain? Haan: `long long` / `long`.
- Kya humne library ka `abs` nahi liya? Haan, `if` uska kaam karta hai.
- Kya saare `t` tickets padhe? Loop `t` baar chalta hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sign aur size ke baare me sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: `if` ka kaunsa hissa chalta hai, `absDiff` kya lautata hai, aur kya print hota hai.

[[visual:bus-gap-dry-run]]

### Time complexity kya hai?

`absDiff` ek tulna aur ek ghataana karta hai, to wo `O(1)` hai. `t` tickets ke saath kul time complexity `O(t)` hai. Km-dar-km chalna har ticket par `O(|x - y|)` hota, yaani `4·10^9` kadam tak.

### Space complexity kya hai?

Logic ke liye `O(1)` extra. Hum output ka text rakhte hain, jo `O(t)` characters hai.

### Dilchasp observations

- `absDiff` bas ek difference ka `abs` hai, aur ab hume pata hai ki `abs` ke andar kya hai: ek `if`.
- Function **symmetric** ho sakta hai: inputs ki jagah badalne se jawab nahi badalta. Haath se jaanchne ka ye tez tareeka hai.
- Inputs ka `int` me aana ye nahi batata ki jawab bhi aayega. Output ki range hamesha alag se jaancho.

### Aam galtiyan

- `x - y` lautana aur negative dooriyan print karna.
- `int` use karna. `-2·10^9` se `2·10^9` tak result ghoom kar negative number ban jaata hai.
- Sirf return type `long long` karna par parameters `int` rehne dena, jisse ghataana widen hone se pehle overflow ho jaata hai.
- `int` values par `abs(x - y)` se sirf sign theek karna. Andar ka ghataana phir bhi overflow hota hai; `abs` pehle se toote number ko theek nahi kar sakta.

### Edge cases jo hamare tests jaanchte hain

Dono stops ek hi marker par, ek stop khud depot `0`, pehla stop chhota aur pehla stop bada, depot ke alag-alag taraf ke stops, highway ke dono sire (`4·10^9` door), aur door-door stops wale 20,000 tickets.

### Interview follow-ups

- "Teen stops me sabse door wala joda dhoondho." `absDiff` teen baar bulao aur sabse bada result rakho, jo sabse bade marker me se sabse chhota ghataane jaisa hi hai.
- "Kya ise bina `if` ke likh sakte ho?" Haan: `max(x, y) - min(x, y)`. Par `max` aur `min` ke andar bhi ek `if` hai.

**Reflection naye idea ko purane se jodta hai: jo `if` tumne stage S1 me seekha, wo function ke andar aakar dobara use hone wala auzaar ban jaata hai, aur `absDiff` aisa auzaar hai jise tum kai problems me phir bulaoge.**
