## Samasya

**`N(1) = R` aur `N(k) = N(k − 1) + G + flip(N(k − 1))`, jahan flip haar ko doosre sire se padhta hai aur `R` aur `G` badal deta hai. `k` 60 tak ke har sawaal `k p` ke liye print karo ki `N(k)` ke pehle `p` motiyon me kitne `R` moti hain.**

```text
Input    Output
3        2
3 5      4
4 11     1
3 2
```

`N(3) = RGGGRRG`, aur uske pehle 5 moti `RGGGR` me 2 laal moti hain. `N(4) = RGGGRRG G RGGRRRG`, aur uske pehle 11 motiyon me 4. `N(3)` ke pehle 2 moti, `RG`, me 1.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan do sawaal sab kuch tay karte hain: "flip theek-theek kya karta hai?" aur "haar kitna lamba hai?". Pehla sawaal mukhya jaal chhupata hai, doosra seedha hal khatam kar deta hai.

Chalo statement ko uske **key hisson** me todte hain:

- `N(k)` **teen hisson** se bana hai: `N(k − 1)` ki ek copy, ek **hara** moti, aur `N(k − 1)` ka **flip**.
- Flip **do** kaam karta hai: wo kram **ulta** karta hai aur `R` aur `G` **badalta** hai. `flip(RGG) = RRG`: ulta karke `GGR`, rang badal kar `RRG`.
- `N(k)` me **`2^k − 1`** moti hain. `k = 60` ke liye ye `1152921504606846975` hai.
- Hum **pehle `p`** motiyon me `R` moti ginte hain, position 1 se `p` tak.
- `redPrefix` **recursive** hona chahiye, round `k − 1` par **ek** call ke saath.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
long long redPrefix(int k, long long p) {
    // base case: k == 1, the necklace is just "R"
    // p before the middle bead: the answer is inside N(k - 1)
    // p at or past the middle: all of N(k - 1), the G, and part of the flip
}
```

Har line abhi nahi pata. Par ye pata hai ki ye ek round aur ek lambai leta hai, ek ginti lautata hai, aur round `k − 1` par khud ko bulata hai.

### Input ke baare me sawaal

- `k` kitna bada hai? **1 se 60.**
- `p` kitna bada hai? **1 se `2^k − 1`**, to `p` hamesha haar ke andar hai.
- Kitne sawaal? **`10^4` tak.**
- Kya `p` poora haar ho sakta hai? **Haan**, `p = 2^k − 1`.

### Haar ke baare me sawaal

- Kya beech ka moti hamesha hara hai? **Haan.** Ye aakhri round me joda gaya `G` hai, position `2^(k − 1)` par.
- Kya pehla moti hamesha laal hai? **Haan.** `N(k)` `N(k − 1)` se shuru hota hai, jo `N(k − 2)` se shuru hota hai, aur aise hi neeche `N(1) = R` tak.
- Kya flip sirf ulta karta hai? **Nahi.** Wo ulta **aur** rang badalta hai. Yahi jaal hai.

### Recursion ke baare me sawaal

- Ye kitni gehri ja sakti hai? Round `k` round `k − 1` ko bulata hai, to **zyada se zyada 60 frames**.
- Har frame me kitni calls ki ijaazat hai? **Ek**, statement ke hisaab se, aur hum dekhenge ki ek kaafi hai.
- Ek frame ko kya milta hai? **Ek round aur ek lambai**: "`N(j)` ke pehle `x` motiyon me laal moti gino".

### Output ke baare me sawaal

- Jawab kitna bada hai? **Zyada se zyada `p`**, to zyada se zyada `1152921504606846975`, jo signed 64-bit number me aata hai (max `9223372036854775807`). Sabse bada jawab poore `N(60)` ka hai: `576460752303423487`.
- Kya jawab 0 ho sakta hai? **Nahi.** Pehla moti `R` hai aur `p ≥ 1`, to har jawab kam se kam 1 hai.
- Kaunse types? `p` `int` me nahi aata: `long long` / `long` lo. JavaScript ke numbers sirf `2^53` tak sahi hain, to JavaScript ko `BigInt` chahiye.

> **Note:** Ek doosra, chupchaap overflow two ki powers me rehta hai. C++ aur Java me `1 << 40` ek `int` shift hai. Java me ye chupchaap `1 << 8 = 256` ban jaata hai, C++ me undefined behaviour hai. Jab bhi shift 30 paar kar sakta ho, C++ me `1LL << k` aur Java me `1L << k` likho.

> **Note:** Pattern banane wale niyam ke saath, code ke baare me sochne se pehle hamesha pehle teen-chaar nateeje haath se likho. Kaagaz par `N(1)` se `N(4)` tak das minute beech ka moti, mirror aur ginti dikha dete hain. Khud dekhna hi unhe yaad rakhne ka tareeka bhi hai: jo hum khud nikaalte hain wo sirf padhe hue se kahin behtar yaad rehta hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle haar positions ke saath banate hain. Har ek ka beech ka moti `^` se nishaan kiya hai.

```text
position:  1 2 3 4 5 6 7 8 9 10 11 12 13 14 15
N(1)       R
N(2)       R G G
             ^
N(3)       R G G G R R G
                 ^
N(4)       R G G G R R G G R G  G  R  R  R  G
                         ^
```

Kuch observations:

- **`N(k − 1)` `N(k)` ki shuruaat hai.** To pehle moti ek round se agle round tak kabhi nahi badalte. `N(3)` `N(4)` ki shuruaat hai, aur `N(4)` `N(5)` ki.
- `N(k)` ka beech ka moti position **`mid = 2^(k − 1)`** par hai, aur wo hamesha `G` hai.
- Beech ke baad, moti `N(k − 1)` ke moti hain **ulte padhe aur naye rang me**: moti `mid + 1` moti `mid − 1` ka mirror hai, moti `mid + 2` moti `mid − 2` ka, aur aise hi.

Chalo har poore haar ke laal moti gino, `R(j)`:

```text
j       1   2   3   4    5
beads   1   3   7   15   31
R(j)    1   1   3   7    15
```

Wajah ye hai. `N(j − 1)` ke flip me utne `R` hain jitne `N(j − 1)` me `G`, kyunki har moti ka rang badalta hai. To `R(j) = R(j − 1) + 0 + G(j − 1)`, aur `R(j − 1) + G(j − 1)` `N(j − 1)` ke saare moti hain: `j ≥ 2` ke liye **`R(j) = 2^(j − 1) − 1`**, aur `R(1) = 1`.

Ab kuch examples.

```text
k = 3, p = 5:   R G G G R            ->  2
```

**Kyun ye example?** Ye beech se ek moti aage jaata hai. Hum poora `N(2)` (1 laal), beech ka `G`, aur flip ka ek moti dekhte hain, moti 5, jo moti 3 (`G`) ka mirror hai aur `R` ban jaata hai. To `1 + 0 + 1 = 2`.

```text
k = 4, p = 8:   R G G G R R G G      ->  3
```

**Kyun ye example?** Ye theek beech par rukta hai. Jawab `N(3)` ke saare laal moti hain, `R(3) = 3`, aur hara beech kuch nahi jodta.

```text
k = 2, p = 3:   R G G                ->  1
```

**Kyun ye example?** Ye flip wala sabse chhota case hai, aur jaal turant pakadta hai: `flip(R)` `G` hai, `R` nahi. Agar hum sirf ulta karte, to jawab 2 dete.

Haath se chalane ke liye hum pehla sample lenge, kyunki `(3, 5)` aur `(4, 11)` dono beech ke paar jaate hain aur `(3, 2)` ek beech se pehle rehta hai.

### Brute force

Sabse seedha idea niyam se haar banata hai aur ginta hai:

```python
def flip(s):
    return "".join("G" if c == "R" else "R" for c in reversed(s))

necklace = "R"
for _ in range(k - 1):
    necklace = necklace + "G" + flip(necklace)
answer = necklace[:p].count("R")
```

Ye sahi hai, aur pattern ko aankh se jaanchne ka achha tareeka hai. Par `N(k)` me `2^k − 1` moti hain. `k = 20` ke liye ye lagbhag `10^6` characters hain, theek. `k = 60` ke liye ye lagbhag `1.15 · 10^18` characters hain: kisi bhi computer ki memory se zyada, aur kisi bhi judge ke time se bahut zyada. **Time aur memory dono `O(2^k)` hain.**

Jo dabba hume yahan chahiye wo `O(k)` hai: har round ek kadam. Haar me lagbhag `2^k` moti hain, to ye uski lambai ka logarithm hai, binary search jaisa. `k` sirf 60 hai, to har sawaal par 60 kadam perfect honge.

### Optimal

Chalo **leap of faith** use karte hain. Maan lo `redPrefix(k − 1, x)` pehle se `N(k − 1)` ke pehle `x` motiyon ke laal moti deta hai, 0 se `2^(k − 1) − 1` tak kisi bhi `x` ke liye. `N(k)` ka jawab kaise dein? `mid = 2^(k − 1)` lo. Do case hain.

**Case 1: `p < mid`.** Pehle `p` moti saare `N(k − 1)` ki pehli copy ke andar hain. To jawab bas `redPrefix(k − 1, p)` hai.

**Case 2: `p ≥ mid`.** Hum poora `N(k − 1)`, hara beech, aur flip ke pehle `q = p − mid` moti dekhte hain. Un `q` motiyon ke laal moti ginne ke liye hume mirror chahiye.

**Mirror.** `L = 2^(k − 1) − 1` ko `N(k − 1)` ki lambai maano. Flip `N(k − 1)` ko aakhir se padhta hai, to flip ka `j`-va moti `N(k − 1)` ka moti `L + 1 − j` hai, rang badla hua. `N(k)` me flip ka `j`-va moti position `mid + j` par baithta hai, aur `L + 1 − j = mid − j`. To:

```text
bead (mid + j) of N(k)  =  swap( bead (mid - j) of N(k - 1) )      for j = 1 .. mid - 1
```

Chalo ise `N(4)` par dekhte hain, jahan `mid = 8`:

```text
position in N(4):     9   10   11   12   13   14   15
mirrors position:     7    6    5    4    3    2    1
bead there in N(3):   G    R    R    G    G    G    R
swapped, in N(4):     R    G    G    R    R    R    G
```

Aakhri row `RGGRRRG` hai, hamari drawing me `N(4)` ke moti 9 se 15 tak bilkul yahi.

**Ginti.** Flip ke pehle `q` moti **`N(k − 1)` ke aakhri `q` motiyon** ke mirror hain, positions `L − q + 1` se `L` tak. Unka rang badla hua hai, to unme laal moti un aakhri `q` motiyon ke **hare** moti hain:

```text
red in the first q beads of the flip
    = green in the last q beads of N(k - 1)
    = q - (red in the last q beads of N(k - 1))
    = q - ( R(k - 1) - redPrefix(k - 1, L - q) )
```

Aakhri line kehti hai: aakhri `q` motiyon ke laal moti `N(k − 1)` ke saare laal moti hain, minus uske pehle `L − q` motiyon ke laal moti. Ab case 2 ke teeno hisse jodo:

```text
answer = R(k - 1)  +  0  +  q - R(k - 1) + redPrefix(k - 1, L - q)
       = q + redPrefix(k - 1, L - q)
```

**`R(k − 1)` kat jaata hai.** Hume uska formula bhi nahi chahiye. Aur `L − q = (2^(k − 1) − 1) − (p − 2^(k − 1)) = 2^k − 1 − p`. To:

- **Base case:** `k == 1`. `N(1) = R`, aur `p` 0 ya 1 hai, to jawab `p` hai.
- **Case 1:** `p < mid`: `redPrefix(k − 1, p)` lautao.
- **Case 2:** `p ≥ mid`: `(p − mid) + redPrefix(k − 1, 2^k − 1 − p)` lautao.

Chalo ab tak ka recap karte hain:

1. `N(k)` `N(k − 1)` ki ek copy, ek hara moti, aur ek mirror ki hui, naye rang wali copy hai.
2. Beech se pehle, sawaal bina badle neeche jaata hai.
3. Beech ke baad, mirror "flip ke pehle `q` motiyon me laal" ko "`N(k − 1)` ke aakhri `q` motiyon me hara" bana deta hai, aur poori ginti `R(k − 1)` kat jaati hai.
4. To har case ek call karta hai, round `k − 1` par.

`p = mid` par case 2 jaancho: `q = 0`, aur `2^k − 1 − mid = mid − 1 = L`, to hume `redPrefix(k − 1, L)` milta hai, poora `N(k − 1)`. Ye sahi hai: beech ka moti hara hai aur kuch nahi jodta. `p = 2^k − 1` par jaancho: `2^k − 1 − p = 0`, aur jawab `q = mid − 1` hai, jo `R(k) = 2^(k − 1) − 1` hai. Phir sahi.

Argument `2^k − 1 − p` 0 ho sakta hai. Ye theek hai: 0 har `mid` se chhota hai, to case 1 use `k = 1` tak le jaata hai, jahan jawab `p = 0` hai.

**Kya leap of faith surakshit hai?** Leap tabhi chalta hai jab har chhoti call ko aisa sawaal mile jiska wo jawab de sake: ek lambai `x` jahan `0 ≤ x ≤ 2^(k − 1) − 1`, yaani `N(k − 1)` ki lambai. Chalo dono case jaanchte hain. Case 1 me `p < mid = 2^(k − 1)`, to `p ≤ 2^(k − 1) − 1`. Case 2 me `mid ≤ p ≤ 2^k − 1`, to `2^k − 1 − p` `0` aur `2^k − 1 − mid = 2^(k − 1) − 1` ke beech hai. Dono `N(k − 1)` ke andar hain. To `k` par induction se, har frame ek sahi sawaal hai, aur base case `k = 1` ko `p` 0 ya 1 milta hai.

> **Note:** Har recursion par bharosa karne se pehle do cheezein jaancho: chhoti call sach me chhoti hai (yahan round 1 se ghat-ta hai), aur uske arguments us range ke andar hain jise sambhalne ka tumhara function vaada karta hai. Range se bahar argument wali call hi recursion ke zyada tar off-by-one bugs ki shakal hoti hai.

```python
def red_prefix(k, p):
    if k == 1:
        return p
    mid = 1 << (k - 1)
    if p < mid:
        return red_prefix(k - 1, p)
    return (p - mid) + red_prefix(k - 1, (1 << k) - 1 - p)
```

Chalo ise `(4, 11)` par haath se chalate hain aur stack frames likhte hain:

```text
redPrefix(4, 11)   mid = 8, p >= 8: q = 3, back = 15 - 11 = 4, waits for redPrefix(3, 4)
  redPrefix(3, 4)    mid = 4, p >= 4: q = 0, back = 7 - 4 = 3, waits for redPrefix(2, 3)
    redPrefix(2, 3)    mid = 2, p >= 2: q = 1, back = 3 - 3 = 0, waits for redPrefix(1, 0)
      redPrefix(1, 0)    base case, returns 0
    redPrefix(2, 3)    returns 1 + 0 = 1
  redPrefix(3, 4)    returns 0 + 1 = 1
redPrefix(4, 11)   returns 3 + 1 = 4
```

Chaar frames, jawab 4, sample jaisa. Chalo frames ko motiyon ki tarah padhte hain. Sabse upar ka frame kehta hai: "`N(4)` ke pehle 11 motiyon me, beech ke baad ke 3 moti (positions 9, 10, 11) mirror hain; baaki ko `N(3)` ke 4 motiyon se gino". Sawaal neeche jaate hue dono aadhon ke beech koodta hai, aur har frame wo moti jod deta hai jinhe wo turant tay kar sakta hai.

Aur `(3, 5)`:

```text
redPrefix(3, 5)   mid = 4, p >= 4: q = 1, back = 7 - 5 = 2, waits for redPrefix(2, 2)
  redPrefix(2, 2)   mid = 2, p >= 2: q = 0, back = 3 - 2 = 1, waits for redPrefix(1, 1)
    redPrefix(1, 1)   base case, returns 1
  redPrefix(2, 2)   returns 0 + 1 = 1
redPrefix(3, 5)   returns 1 + 1 = 2
```

Jawab 2. Sample ka aakhri sawaal, `(3, 2)`, round 3 me kabhi beech paar nahi karta: `2 < 4`, to `redPrefix(3, 2)` `redPrefix(2, 2)` se poochhta hai, jo `N(2)` ke beech par hai: `q = 0`, `back = 1`, aur `redPrefix(1, 1) = 1`. Jawab 1 hai, `RG` ka akela `R`.

Ek aur, doosre sample se `(5, 16)`: `mid = 16`, to `q = 0` aur `back = 31 − 16 = 15`, aur `redPrefix(4, 15)` poora `N(4)` hai: `q = 7`, `back = 0`, aur `p = 0` ki chain 0 deti hai. To jawab `0 + 7 + 0 = 7` hai.

Ek lambi chain dikhati hai ki `p` kaise safar karta hai. `(6, 40)` lo. Har row ek frame hai: round, use mila `p`, aur sawaal neeche bhejne se pehle wo kya jodta hai.

```text
round   p     mid   case          adds   passes down
6       40    32    past middle   8      63 - 40 = 23
5       23    16    past middle   7      31 - 23 = 8
4       8     8     at middle     0      15 - 8 = 7
3       7     4     past middle   3      7 - 7 = 0
2       0     2     before        0      0
1       0     -     base          0      -
```

Jawab `8 + 7 + 0 + 3 + 0 + 0 = 18` hai. Chaho to brute force se jaancho: `N(6)` banao aur uske pehle 40 motiyon ke laal moti gino. **Sawaal ek aadhe se doosre me koodta hai, aur har chhalaang motiyon ka ek block ek saath tay kar deti hai.**

Bade numbers bhi aise hi chalte hain. `k = 60` aur `p = 2^59 + 1` lo, `N(60)` ke beech se ek moti aage. Sabse upar ka frame `q = 1` jodta hai (moti `2^59 + 1` moti `2^59 − 1` ka mirror hai, `N(59)` ka aakhri moti, jo `G` hai, to wo `R` ban jaata hai) aur `2^60 − 1 − p = 2^59 − 2` neeche bhejta hai. Round 59 me ye beech `2^58` ke paar hai: wo `2^58 − 2` jodta hai aur `1` neeche bhejta hai. Wahan se `p = 1` seedha base tak jaata hai, jo 1 jodta hai. Jawab `1 + (2^58 − 2) + 1 = 2^58 = 288230376151711744` hai, 60 frames me mila, jinme se sirf teen ne kuch joda.

> **Note:** Har frame round `k − 1` par **theek ek** call karta hai. To recursion tree zyada se zyada `k` frames ki ek chain hai, aur time har sawaal ke liye `O(k)` hai. Jab recursion design karo, likhne se pehle har frame ki calls gino: har level par ek call chain deti hai, har level par do calls `2^k` leaves wala tree deti hain.

Pehla galat raasta: **swap bhool jaana**. Agar flip sirf ulta karta, to beech ke baad ke motiyon me utne laal moti hote jitne `N(k − 1)` ke aakhri `q` motiyon me, aur code `q − R(k − 1) + redPrefix(k − 1, back)` ki jagah `R(k − 1) − redPrefix(k − 1, back)` jodta. `(2, 3)` ke liye wo `1 + (1 − 0) = 2` kehta hai, par `N(2) = RGG` me 1 laal moti hai. **Seekh: jab niyam do kaam kare, to dono ko formula me likho aur har ek ke liye wo sabse chhota case jaancho jahan wo farak daalta hai.**

Doosra galat raasta: **mirror index me ek ka farak**. Ye sochna aasan hai ki "moti `mid + j` moti `mid − j` ka mirror hai, to beech ke baad ke `q` moti `mid − q` moti chhodte hain" aur `redPrefix(k − 1, 2^k − p)` bula dena. Par bina chhue moti positions 1 se `mid − q − 1` hain: moti `mid − q` khud mirror wale motiyon me se ek hai. `(2, 2)` ke liye galat code `redPrefix(1, 2)` bulata hai, 1 moti wale haar se 2 moti maangta hai, aur 1 ki jagah 2 print karta hai. **Seekh: mirror formula ko dono siron par jaancho, `q = 0` aur `q = mid − 1`. Yahan `q = 0` ko poora `N(k − 1)` dena chahiye, jo `mid − 1` moti hai, `mid` nahi.**

Teesra galat raasta: **beech ke moti ko laal ginna**, case 2 me 1 jodna. Tab beech paar karne wala har jawab har paar kiye level ke liye ek se bada ho jaata hai. `(2, 2)` ke liye wo 2 print karta hai. **Seekh: beech ka moti niyam ka hissa hai; uska rang equation me likho, tab bhi jab wo 0 jode.**

Chautha galat raasta **time** ke baare me hai, jawab ke nahi. Ek learner formula ko jaisa hai waisa copy kar deta hai:

```python
return red_prefix(k - 1, mid - 1) + q - (red_prefix(k - 1, mid - 1) - red_prefix(k - 1, back))
```

Ye sahi hai: `red_prefix(k − 1, mid − 1)` `R(k − 1)` hai. Par ab ek frame **teen** calls karta hai, aur unme se do poora haar maangti hain, jo phir ek level neeche do poore-haar wali calls karta hai. `C(k)` ko poore `N(k)` ki calls maano. Tab `C(k) = 1 + 2 · C(k − 1) + (k − 1)`, jo har round doguna hota hai:

```text
k       4     10      20         30            60
C(k)    26    2036    2097130    2147483616    about 2.3 * 10^18
```

`k = 60` ke liye ye kabhi khatam nahi hota. Jis algebra ne `R(k − 1)` ko kaata wo sirf sundar nahi hai: **wahi recursion ko chain banaye rakhta hai.** Agar kabhi `R(k − 1)` chahiye, to uska formula `2^(k − 2) − 1` lo, call nahi.

`(3, 7)`, poore `N(3)`, ke liye dono recursion trees banao, aur farak saaf dikhta hai. Baayi taraf ki chain hamara hal hai; daayi taraf ka tree teen-call wala version hai.

```text
one call per frame          three calls per frame
(3, 7)                      (3, 7)
  (2, 0)                      (2, 3)       (2, 3)       (2, 0)
    (1, 0)                    (1, 1) (1, 1) (1, 0)   (1, 1) (1, 1) (1, 0)   (1, 0)
3 calls                     11 calls
```

Har round neeche, daayan tree lagbhag doguna hota hai. Yahi `C(k)` ke peeche ki tasveer hai: **time = calls ki ginti × har call ka kaam**, aur calls ki ginti us tree ka size hai jo tum banate ho.

Recursion kitni gehri hai? Har round ek frame: zyada se zyada 60 frames. Har language ise sambhal leti hai; na bada stack chahiye, na thread. Ise us recursion se milao jo `p` jaisi value me 1 se neeche jaati: wo `10^18` frames gehri hoti. Yahan recursion `k` me 1 se neeche jaati hai, aur `k` chhota hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya base case `k == 1` `p` lautata hai? Haan: `N(1) = R`, aur `p` 0 ya 1 hai.
- Kya `mid` ek **64-bit** shift hai? C++ me `1LL << (k - 1)`, Java me `1L << (k - 1)`, JavaScript me `1n << BigInt(k - 1)`.
- Case 1 `p < mid` use karta hai, to `p = mid` case 2 me jaata hai. Haan, aur case 2 use sambhalta hai (`q = 0`).
- Kya mirror argument `2^k − 1 − p` hai, `− 1` ke saath? Haan.
- Kya har frame me **ek** recursive call hai? Haan.
- Kya `p` aur jawab 64-bit hain? Haan: `long long`, `long`, `BigInt`.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha: mirror aur katna.

> **Note:** JavaScript me `p` ek `BigInt` hai, par `k` normal number rehta hai, kyunki wo bas 60 tak ka counter hai. Isiliye code `1n << BigInt(k - 1)` likhta hai: `BigInt` shift ko dono taraf `BigInt` chahiye.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam dekhte hain. Har frame ya to sawaal bina badle `N(k − 1)` ko de deta hai, ya beech ke baad ke mirror motiyon ko tay karke baaki aage bhejta hai.

[[visual:necklace-dry-run]]

### Time complexity kya hai?

Har round ek call, har ek `O(1)`: Time complexity **har sawaal ke liye `O(k)`** hai, aur input ke liye `O(t · k)`, zyada se zyada `10^4 · 60 = 600000` calls. Brute force ko `O(2^k)` time aur memory chahiye.

### Space complexity kya hai?

Stack zyada se zyada `k ≤ 60` frames rakhta hai: `O(k)`. Aur kuch store nahi hota.

### Dilchasp observations

- **Jawab `k` par nirbhar nahi karta**, jab tak `p ≤ 2^k − 1`: `N(k − 1)` `N(k)` ki shuruaat hai. Case 1 theek yahi baat hai. Tum hamesha `k = 60` se shuru karke wahi jawab pa sakte ho.
- `k ≥ 2` ke liye poore haar `N(k)` me `2^(k − 1) − 1` laal moti hain: aadhe se zara kam.
- Calls ki ginti hamesha theek `k` hai, `p` kuch bhi ho. Sirf kuch **jodne** wale frames ki ginti badalti hai: `(60, 2^59 + 1)` wale example me 60 me se sirf teen frames ne joda.
- Recursion ek **chain** hai, tree nahi, kyunki har frame sirf ek aadha dekhta hai: wo aadha jahan `p`-va moti hai.
- Flip hi samasya ko dilchasp banata hai. Flip ki jagah seedhi copy ke saath, `N(k) = N(k − 1) + G + N(k − 1)`, doosre aadhe ko mirror ki zaroorat hi nahi hoti.

### Aam galtiyan

- String banana: `2^60` moti kabhi nahi aate.
- Bhool jaana ki flip rang **badalta** hai.
- `1 << (k - 1)` ko `int` shift rakhna: `k = 32` se galat (Java) ya undefined (C++).
- Mirror wale hisse ke liye `2^k − 1 − p` ki jagah `2^k − p`.
- Beech ke moti ko laal ginna.
- Case 1 ko `p ≤ mid` likhna: tab `p = mid` `N(k − 1)` se `mid` moti maangta hai, uske paas jitne hain usse ek zyada. `(2, 2)` ke liye ye 1 ki jagah 2 deta hai.
- `R(k − 1)` ke liye `redPrefix(k − 1, mid − 1)` bulana: sahi par exponential.
- JavaScript me `p` ke liye `Number` lena: `2^53` se upar ki positions aakhri digits kho deti hain.

Tez hal par bharosa karne se pehle, use har chhote sawaal par brute force se milao: 12 tak har `k` aur 1 se `2^k − 1` tak har `p` ke liye, dono ko milna chahiye. Ye lagbhag 8000 sawaal hain aur pal bhar lagta hai. Aisa **stress test** mirror ki chook aur chhoota swap turant pakad leta hai, kyunki dono `k = 2` par hi fail hote hain. String banane wala brute force dheema hai, par wo niyam ki sabse imaandaar tasveer hai, isliye chhote cases ke liye sabse achha judge hai.

### Hamare tests kaunse edge cases jaanchte hain

`k = 1`, har chhote `k` ke poore haar, theek beech par `p`, beech se ek moti pehle aur ek moti baad, lambe haaron ki chhoti shuruaat, poora `N(60)` (sabse bada jawab `576460752303423487`), `N(60)` ka pehla aur beech ka moti, `int`-shift jaal ke liye `2^31`, `2^32` aur `2^40` par beech, aur 30 se 60 tak `k` wale `10^4` sawaal, jahan koi bhi exponential recursion time se bahar ho jaati hai.

### Interview follow-ups

- "Moti `p` ka rang kya hai?" Wahi mirror, har round ek call: agar `p == mid` to `G`; agar `p < mid` to `N(k − 1)` se `p` ke baare me poochho; warna `N(k − 1)` se moti `2^k − p` ke baare me poochho aur rang badlo. Dhyan do ki yahan `2^k − p` **sahi** hai, kyunki hum ek moti poochh rahe hain, motiyon ki ginti nahi.
- "Pehle `p` me kitne hare moti?" `p − redPrefix(k, p)`.
- "Agar beech ka moti laal hota to?" Tab case 2 beech ke liye 1 jodta hai, aur `R(k − 1)` phir bhi kat-ta hai: `(p − mid) + 1 + redPrefix(k − 1, 2^k − 1 − p)`. Upar ka galat hal us doosre niyam ke liye sahi ban jaata hai. **Galat jawab aksar thode alag sawaal ka sahi jawab hota hai**, isiliye niyam dhyan se padhna itna zaroori hai.
- "Positions `l` aur `r` ke beech kitne laal moti?" `redPrefix(k, r) − redPrefix(k, l − 1)`: prefix ginti ek ghatav se range ginti ban jaati hai, prefix sums ki tarah.
- "Sabse chhota `p` kaunsa hai jiske pehle `p` motiyon me theek `c` laal moti hon?" `p` badhne par `redPrefix(k, p)` kabhi nahi ghat-ta, to `p` par binary search chalta hai: binary search ke lagbhag 60 kadam, har ek `redPrefix` ki 60 frames wali call, to har sawaal ke liye `O(k^2)`.
- "Saabit karo ki `R(j) = 2^(j − 1) − 1`." Induction se: `R(2) = 1`, aur `R(j) = R(j − 1) + G(j − 1)` `N(j − 1)` ki lambai hai, jo `2^(j − 1) − 1` hai.
- "Kya ise bina recursion ke kar sakte ho?" Haan: `k` se 2 tak ek loop jo `p` rakhta hai aur jab bhi `p ≥ mid` ho `q` jodta hai, `p` ko `2^k − 1 − p` se badal kar, aur `k = 1` par aakhri `p` jodta hai. Ye isliye chalta hai kyunki har frame apna saara jodna ek call ke baad karta hai, aur kuch yaad nahi rakhna padta.

**Reflection se seekh purane idea se judti hai: leap of faith kehta hai "`redPrefix(k − 1, ·)` par bharosa karo", aur mirror ka algebra tay karta hai ki hume kitni baar bharosa karna hai. Jab ginti kat jaati hai, har level par ek call kaafi hai, aur `10^18` motiyon ka haar 60 kadam leta hai.**
