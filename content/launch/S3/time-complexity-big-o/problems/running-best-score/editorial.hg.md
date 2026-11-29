## Samasya

**Ek quiz show me `n` rounds hain, aur har round ka score negative bhi ho sakta hai. Har round ke baad ab tak ka sabse achha ek-round score print karo.**

```
Input:
6
-5 3 2 8 -1 8

Output:
-5 3 3 8 8 8
```

Round 1 ke baad best -5 hai. Round 2 me 3 aata hai, round 4 me 8, aur baad me koi 8 ko nahi harata.

## Samasya samjho

Turant code par mat koodo. Pehle statement dheere padho aur sawaal poochho.

> **Note:** Interview me shuruaati value chunne se pehle poochho "kya values negative ho sakti hain?" Is samasya me yahi ek sawaal tay karta hai ki tumhara jawab sahi hai ya nahi.

Statement ko tod kar dekho:

- **Har round ka ek score**, kram se.
- **Har round ke baad** ek jawab: isliye output me `n` numbers hain, 1 nahi.
- **Ab tak ka best** matlab `a_1, …, a_i` me sabse bada, current round ko milakar.

Hal pata nahi, par dhaancha pata hai:

```
best_so_far(a) -> list of n numbers
```

### Input ke sawaal

- Kitne rounds? **1 se 2 · 10^5.**
- Score kitna bada ya chhota ho sakta hai? **−10^9 se 10^9 tak.** Dono 32-bit `int` me aate hain, jo lagbhag −2.1 · 10^9 se 2.1 · 10^9 tak jaata hai.
- Kya har score negative ho sakta hai? **Haan.**

### Output ke sawaal

- Kitne numbers? Theek `n`, ek line me.
- Kya koi aisi value print ho sakti hai jo kabhi score thi hi nahi? **Nahi.** Har jawab kisi na kisi round ka score hai.

## Hal tak pahuncho

Chalo kuch examples haath se karte hain.

**Example 1:** `3 1 4 1 5` → `3 3 4 4 5`.

**Kyun ye example?** Best tabhi badalta hai jab naya record aaye (4, phir 5). Records ke beech wo wahi rehta hai.

**Example 2:** `-7 -3 -9 -3` → `-7 -3 -3 -3`.

**Kyun ye example?** Har score negative hai. Ye un programs ko pakadta hai jo best ko 0 se shuru karte hain.

**Example 3:** `5 4 3 2 1` → `5 5 5 5 5`.

**Kyun ye example?** Pehla score sabse bada hai, isliye jawab kabhi nahi badalta. Ye jaanchta hai ki hum pehla score kho na dein.

Ab asli observation. Dekho round `i + 1` jawab ko kaise badalta hai. `a_1, …, a_(i+1)` ka best do cheezon me bada hai: `a_1, …, a_i` ka best, jo humein pehle se pata hai, aur ek naya score `a_(i+1)`. Aur kuch naya nahi hai. To:

```
best(1)     = a_1
best(i + 1) = max(best(i), a_(i+1))
```

Ye niyam safe kyun hai? Rounds 1 se `i + 1` tak ka har score ya to pehle `i` scores me se ek hai, aur isliye `best(i)` se bada nahi, ya wo naya score `a_(i+1)` hai. In sab me sabse bada un do me se bada hi hoga.

Chalo is niyam se sample 1 chalate hain:

- Round 1: best = -5.
- Round 2: max(-5, 3) = 3.
- Round 3: max(3, 2) = 3.
- Round 4: max(3, 8) = 8.
- Round 5: max(8, -1) = 8.
- Round 6: max(8, 8) = 8.

Jawab `-5 3 3 8 8 8` hain, expected output jaise hi.

### Brute force

Seedha tareeka statement ke shabdon par chalta hai: har round ke liye ab tak ke saare scores dekho.

```
for i in 1..n:
    m = a_1
    for j in 1..i:
        m = max(m, a_j)
    output m
```

Ye sahi hai. Ab kaam gino. Round 1 1 score dekhta hai, round 2 2 scores, round `n` `n` scores. Kul 1 + 2 + … + n = n · (n + 1) / 2. `n = 2 · 10^5` par ye lagbhag 2 · 10^10 kadam hain. Computer ek second me lagbhag 10^8 seedhe kadam karta hai, to isme minute lagenge. Verdict Time Limit Exceeded.

Dekho keemat kaise badhti hai. `n = 10^3` par brute force lagbhag 5 · 10^5 kadam karta hai, jo turant hai. `n = 10^5` par lagbhag 5 · 10^9. `n` ko 100 guna bada karne se kaam 10000 guna bada ho gaya. O(n²) ka yahi matlab hai.

> **Note:** Python ka `max(a[:i + 1])` 1 kadam dikhta hai, par wo `i + 1` values ka loop hai, plus slice ki copy. Chhupe loops bhi gine jaate hain.

Brute force jo seekhta hai use phenk deta hai. Round 10 ke baad use 10 scores ka best pata hai, aur phir round 11 me wo zero se shuru karta hai.

### Optimal

Pichhle round ka jawab rakho aur use update karo:

```
best = a_1
for i in 1..n:
    best = max(best, a_i)
    output best
```

Har round 1 comparison hai, to poora kaam O(n) hai: 2 · 10^10 ki jagah 2 · 10^5 kadam.

Ek lalchane wala shortcut hai: `best = 0` se shuru karo, kyunki "0 har score se chhota hai". **Lekin ye galat jawab deta hai!** Scores negative ho sakte hain. `-7 -3 -9 -3` par 0 se shuru karne se `0 0 0 0` print hota hai, aur kisi round me kabhi 0 nahi aaya. Uski jagah pehle score se shuru karo. Ek aur safe shuruaat sabse chhoti mumkin value hai: C++ me `INT_MIN`, Java me `Integer.MIN_VALUE`, ya `-10^9`, sabse chhota allowed score.

C++ aur Java ke liye do aur baatein:

- Output me 2 · 10^5 tak numbers hain. Use ek `string` (C++) ya `StringBuilder` (Java) me banao aur ek baar print karo. C++ me `ios::sync_with_stdio(false)` se sync bhi band karo.
- Java me 2 · 10^5 numbers padhne ke liye tez reader chahiye. Yahan `StreamTokenizer` theek hai: har score size me zyada se zyada 10^9 hai, jise `double` exact rakhta hai. `Scanner` bahut dheema hai.

## Code likho

Code se pehle sanity checks:

- Kya `best` pehle score (ya sabse chhoti mumkin value) se shuru hota hai, 0 se nahi?
- Kya `best` print hone se **pehle** update hota hai, taaki round `i` khud ko gine?
- Kya output me theek `n` numbers hain, single spaces ke saath?
- Kya line ek baar bani aur ek baar print hui?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko pehle sample `-5 3 2 8 -1 8` par chalate hain.

[[visual:running-best-dry-run]]

**Time complexity (samay):** O(n): har round ek comparison, plus padhna aur print karna.

**Space complexity:** scores aur output line ke liye O(n). Agar chalte chalte print karo, to output ke alawa sirf O(1) chahiye.

Dilchasp observations:

- **Pichhla jawab dobara use karo.** Jab `i + 1` ka jawab `i` ke jawab se banta hai, to loop ke andar loop ek loop ban jaata hai. Prefix sums (`stair-sum-queries` me) yahi idea `max` ki jagah `+` se use karte hain.
- **Shuruaati value algorithm ka hissa hai.** Maximum ke liye pehli value ya sabse chhoti mumkin value se shuru karo. Minimum ke liye ulta.
- **Barabari se farak nahi padta.** Yahan `x > best` aur `x >= best` same numbers dete hain, kyunki barabari value ko nahi badalti.

Aam galtiyan:

- `best` ko 0 se shuru karna.
- Har round prefix dobara dekhna (Time Limit Exceeded).
- Ek line ki jagah har number alag line me print karna, ya end me extra space.

Is chapter ke related sawaal: `comma-separated-roll-call` (ek lambi output line banana) aur `canteen-queue-rotation` (baar baar kaam ki jagah ek pass).

Interview follow-ups:

- Agar ye bhi print karna ho ki best pehli baar kis round me aaya? Ek doosra variable rakho, aur use sirf `x > best` par update karo.
- Agar scores ek live stream se aayein jiska koi end nahi? Wahi idea chalta hai: ek variable, har score par ek comparison, purane scores ki koi yaad nahi.

**Revision card:** `best = max(best, a_i)`, `a_1` se shuru, 0 se kabhi nahi; O(n²) ki jagah O(n).

**Jo kaam kar chuke ho use dobara mat karo: jawab aage le chalo.**
