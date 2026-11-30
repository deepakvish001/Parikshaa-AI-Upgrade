## Samasya

**Street-cricket match me 2 batters har single par ends swap karte hain. Scoring app unki IDs `striker` aur `nonStriker` me rakhta hai. Pair ko kisi run se pehle, pehle single ke baad, aur doosre single ke baad chhapo.**

```text
Input:  12 45
Output: 12 45
        45 12
        12 45
```

Output 3 lines ka hai. Doosra single batters ko wapas swap kar deta hai, isliye line 3 line 1 jaisi hai.

## Samasya samjho

Ye sawaal aasaan dikhta hai, aur isiliye kaam ka hai. Ye ek cheez jaanchta hai: kya aap sahi swap likh sakte ho, aur kya use do baar likh sakte ho?

**Input.** Ek line me 2 poore numbers, IDs. Starter ne inhe pehle hi `striker` aur `nonStriker` (Python me `non_striker`) me padh liya hai.

- ID kitni badi ho sakti hai? Zyada se zyada 10^6, jo `int` ki limit, lagbhag 2·10^9, se bahut neeche hai. Hum na jodte hain na guna karte hain, isliye `int` safe hai.
- Kya 2 IDs barabar ho sakti hain? **Haan.** Tab saari 3 lines same hoti hain.
- Kya hamesha bilkul ek pair hai? **Haan.**

**Output.** 3 lines, har ek me 2 numbers aur ek single space:

1. Shuru ka pair: `x y`.
2. Pehle swap ke baad ka pair: `y x`.
3. Doosre swap ke baad ka pair: phir se `x y`.

**Process.** Chhapo, swap karo, chhapo, swap karo, chhapo. Order maayne rakhta hai. Agar pehle print se pehle swap kar diya, to line 1 pehle hi galat hai.

> **Note:** Statement kehta hai ki variables ko sach me swap karo, sirf alag order me mat chhapo. Aage ke sawaal swap hui values se aur kaam karenge, isliye asli swap abhi practise karo.

## Hal tak pahuncho

Chalo kuch inputs haath se try karte hain.

**Udaharan 1:** `12 45` → `12 45`, `45 12`, `12 45`

Kyun ye example? Ye sample hai. 2 IDs alag hain, isliye toota swap line 2 me dikh jaata hai.

**Udaharan 2:** `7 7` → `7 7`, `7 7`, `7 7`

Kyun ye example? Barabar IDs par har swap aisa lagta hai jaise swap hua hi nahi. Galat swap bhi ye test pass kar leta hai. Isliye barabar values wala test kabhi saabit nahi kar sakta ki swap sahi hai.

**Udaharan 3:** `1000000 1` → `1000000 1`, `1 1000000`, `1000000 1`

Kyun ye example? Isme sabse badi aur sabse chhoti ID hai. Swap ko size se fark nahi padta, par extremes ko chalte dekhna achha hai.

**Udaharan 4:** `31 86` 2-step swap ke saath → `31 86`, `86 86`, `86 86`

Kyun ye example? Ye dikhata hai ki sabse aam galti kya chhaapti hai. Ek baar `86 86` dekh liya, to khoyi value turant pakad loge.

Dry run me hum Udaharan 1 follow karenge.

**Observations.**

- Swap khud ko undo karta hai. Do baar swap karo to shuruaat wapas milti hai. Ye kaam ka self-check hai: swap sahi hai to line 3 line 1 ke barabar honi chahiye.
- Sirf line 2 swap dikhati hai. Lines 1 aur 3 same hain.
- 2 swaps code ki wahi 3 lines hain. Doosre ke liye naya idea nahi chahiye.

### Brute force

Sabse seedha tareeka kabhi koi box nahi badalta. Bas input values ko zaroori order me chhaapta hai:

```text
PRINT x, y
PRINT y, x
PRINT x, y
```

Ye sahi hai, aur output kya hona chahiye ye jaanchne ka achha tareeka hai. Par ye kuch swap nahi karta. Aage ke chapters me swap hui values phir use hoti hain (jaise 2 numbers ko sort karna), isliye aapko asli swap chahiye.

### Optimal

Swap ke liye teesra box chahiye. Ye aapne lesson me 2 glass aur ek khaali glass se seekha.

**Ek galat mod.** 2-step swap:

```text
striker ← nonStriker
nonStriker ← striker
```

Ise `31 86` par chalao. Pehli line ke baad `striker` 86 hai, aur 31 hamesha ke liye chala gaya. Doosri line wahi 86 wapas copy karti hai. Ab dono boxes me 86 hai. Judge line 2 par `86 86` dekhta hai aur Wrong Answer kehta hai.

**Sudhaar.** Jo value khone wali hai use bachao:

```text
PRINT striker, nonStriker
temp ← striker
striker ← nonStriker
nonStriker ← temp
PRINT striker, nonStriker
temp ← striker
striker ← nonStriker
nonStriker ← temp
PRINT striker, nonStriker
```

Doosra swap wahi 3 lines hai. Aap wahi `temp` box dobara use kar sakte ho. Uski purani value ab kisi kaam ki nahi, isliye use overwrite karna safe hai.

> **Note:** C++ aur Java me `int temp` sirf pehli baar likho. Doosri baar sirf `temp = striker;` likho. Usi block me type dobara likhna compile error hai.

**Ek aur galat mod.** Kuch learners pehla swap likhte hain, line 2 chhaapte hain, aur phir line 2 ko hi line 3 ki tarah dobara chhaap dete hain, ye sochkar ki "doosra single bhi pehle jaisa hai". **Kaam** wahi hai, par wo alag haalat se shuru hota hai, isliye nateeja alag hai. Line 3 `12 45` honi chahiye, `45 12` nahi.

## Code likho

Code me 3 prints aur 2 swaps hain, har swap 3 lines ka. Submit se pehle check karo:

- Kya line 1 pehle swap se **pehle** chhapi?
- Kya har swap ke 3 steps hain, `temp = striker` se shuru?
- Kya maine `temp` sirf ek baar declare kiya?
- Kya maine bilkul 3 lines chhapi, har ek me single space?
- Kya mere sample me line 3 line 1 jaisi hai?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `12 45` par dry-run karte hain.

[[visual:crease-dry-run]]

| Step | striker | nonStriker | temp | printed |
|---|---|---|---|---|
| read | 12 | 45 | – | – |
| print | 12 | 45 | – | `12 45` |
| first swap | 45 | 12 | 12 | – |
| print | 45 | 12 | 12 | `45 12` |
| second swap | 12 | 45 | 45 | – |
| print | 12 | 45 | 45 | `12 45` |

`temp` ko dekho. Pehle swap ke baad usme 12 hai aur doosre ke baad 45. Usme hamesha wo value hoti hai jo us swap se theek pehle `striker` me thi.

**Time complexity (samay) kya hai?** O(1). Program 6 assignments aur 3 prints karta hai, IDs kuch bhi hon.

**Space complexity kya hai?** O(1): bas ek extra box, `temp`, do baar use hua.

**Dilchasp observations.**

- "Do baar karo aur shuruaat par wapas" ek test hai jo aap kai operations par laga sakte ho: swap, reverse, sikka palatna. Agar do baar karne par shuruaat na mile, to operation me bug hai.
- Barabar inputs swap ke bugs chhupa dete hain. Judge hamesha 2 alag values wale tests bhi daalta hai.
- Python `a, b = b, a` se bhi swap kar sakta hai. Jaanna theek hai, par 3-step swap har language me chalta hai, aur interviews me aksar wahi poocha jaata hai.

**Aam galtiyan.**

- 2-step swap, jo dono boxes barabar kar deta hai.
- Doosra swap bhoolna aur line 2 do baar chhapna.
- Line 1 chhapne se pehle swap karna.
- C++ ya Java me `int temp` do baar likhna.

> **Note:** Jab pakka na ho ki swap sahi hai, use kaagaz par do baar chalao. Shuruaat wapas na mile, to wo line dhoondho jahan value khoyi.

**Related problems.** `cycle-four-boxes` wahi temp idea ring me 4 boxes ke liye use karta hai. `sum-in-64-bit` aage badhkar aisi values jodta hai jo `int` ki limit paar kar sakti hain.

**Interview follow-up.** Kya aap bina `temp` ke 2 poore numbers swap kar sakte ho? Haan, `a = a + b`, `b = a - b`, `a = a - b` se. Par badi values par `a + b` overflow ho sakta hai, isliye `temp` wala swap hi safe jawab hai.

**Sahi swap khud ko undo karta hai: do baar swap karo, aur aapko wahin wapas hona chahiye jahan se shuru kiya.**
