## Samasya

**Ek booking `f` se `l` tak har seat leti hai, dono shamil. `for` loop se chhapo ki usme kitni seats hain aur seat numbers ka jod kya hai.**

```text
Input:  5 9
Output: 5 35
```

Is sawaal me do jaal hain, aur dono classic hain. Pehla ginti hai: 5 se 9 tak 5 seats hain, 9 − 5 = 4 nahi. Doosra jod ka size hai: seats 1 se 10^6 tak ka jod 500000500000 hai, jo `int` ki pakad se bahut aage hai. Accha loop dono sahi karta hai.

## Samasya samjho

**Input.** Ek line me 2 poore numbers, `f` aur `l`. Starter ne inhe pehle se `f` aur `l` naam ke `int` variables me padh liya hai.

- Kya `f` `l` ke barabar ho sakta hai? **Haan.** Tab block 1 seat ka hai, aur jod wahi seat number hai.
- Kya `f` `l` se bada ho sakta hai? **Nahi.** Statement vaada karta hai ki `f` ≤ `l`, isliye block kabhi khaali nahi hota.
- Kya `f` aur `l` `int` me fit hote hain? **Haan.** Wo zyada se zyada 10^6 hain.
- Kya jod `int` me fit hota hai? **Nahi.** Wo 500000500000 tak pahunch sakta hai. `int` 2147483647 par ruk jaata hai.

**Output.** Ek line: ginti, ek space, jod. Sample ke liye: `5 35`.

**Process.** `i` ko `f` se `l` tak har seat number do. Har round me `count` me 1 jodo aur `total` me `i` jodo. Loop ke baad dono chhapo.

> **Note:** "`f` se `l` tak, dono shamil" me hamesha `l - f + 1` values hoti hain. `- f` block se pehle ki seats hatata hai, aur `+ 1` khud seat `f` ko wapas laata hai. Ise har baar apne rough kaam ki pehli line par likho.

## Hal tak pahuncho

Chalo kuch bookings haath se ginte hain, jaise Vanita counter par karti hai.

**Udaharan 1:** `5 9` → seats 5, 6, 7, 8, 9 → `5 35`

Kyun ye example? Ye pehla sample hai. Ginti 5 hai, jabki 9 − 5 sirf 4 hai. Agar tumhara program `4 35` chhapta hai, to tumne ghataya aur `+ 1` bhool gaye.

**Udaharan 2:** `7 7` → sirf seat 7 → `1 7`

Kyun ye example? Ye sabse chhota block hai. `i < l` wala loop yahan 0 round chalta hai aur `0 0` chhapta hai. `f = l` test karna us bug ko pakadne ka sabse tez tareeka hai.

**Udaharan 3:** `1 65536` → `65536 2147516416`

Kyun ye example? Jod 2147483647 se zara aage hai. `int` total wala program har chhota test sahi karta hai aur yahan fail hota hai. Ginti abhi bhi chhoti hai; sirf jod bada hai.

**Udaharan 4:** `1 1000000` → `1000000 500000500000`

Kyun ye example? Ye sabse bada input hai. Loop 10^6 round chalta hai, jo tez hai, aur jod sabse bada mumkin hai.

**Observations.**

- Loop me pehli seat `f` hai, aur aakhri `l`. Isliye shuruaat `i = f` hai aur condition `i <= l`.
- Ant me ginti `l - f + 1` hoti hai. Isse tum apna loop check kar sakte ho.
- Jod sirf badhta hai, aur har round zyada se zyada 10^6 jodta hai. 10^6 round ke baad wo lagbhag 5 × 10^11 hai. Iske liye 64 bits chahiye.
- Jod ka ek formula bhi hai: `(f + l) × (l - f + 1) / 2`. Pehli aur aakhri seat ka jod `f + l` hai, doosri aur aakhri se doosri ka bhi wahi, aur aise hi aage.

### Brute force

Sabse seedha tareeka hai seat 1 se poori gallery par chalna aur sirf block wali seats rakhna:

```text
READ f, l
count ← 0
total ← 0
FOR seat FROM 1 TO l (both included):
    IF seat >= f:
        count ← count + 1
        total ← total + seat
PRINT count, total
```

Ye sahi hai, par seats 1 se `f - 1` par round barbaad karta hai, jo block me nahi hain. Chhote tests par ye doosri raay ki tarah kaam aata hai.

### Optimal

Loop ko block ki pehli seat se shuru karo:

```text
READ f, l
count ← 0
total ← 0            (64-bit)
FOR i FROM f TO l (both included):
    count ← count + 1
    total ← total + i
PRINT count, total
```

C, C++, Java aur JavaScript me loop ki line `for (int i = f; i <= l; i++)` hai. Python me ye `for i in range(f, l + 1)` hai, kyunki `range` apni end value se pehle ruk jaata hai. Loop bilkul `l - f + 1` round karta hai.

**Ek galat mod: ginti ke liye `l - f`.** "5 se 9 matlab 9 minus 5, to 4 seats." Ye phir se fence-post error hai. Tumne seats ke beech ke kadam gine, seats nahi. Sample `4 35` chhapta hai.

**Ek aur galat mod: `int` total.** Program theek dikhta hai, dono samples pass karta hai, aur ek hidden test par Wrong Answer paata hai. Seats 1 se 65536 ke liye asli jod 2147516416 hai. `int` use nahi rakh sakta, isliye value ghoomkar negative number ban jaati hai. Kuch crash nahi hota; jawab bas galat hota hai.

> **Note:** Type chunte waqt poochho: ye variable kabhi bhi sabse badi kaunsi value rakhega? `count` ke liye ye 10^6 hai, isliye `int` theek hai. `total` ke liye ye 500000500000 hai, isliye use `long long` ya `long` hona chahiye.

## Code likho

Submit se pehle ye check karo:

- Kya `i` `f` se shuru hota hai, 0 ya 1 se nahi?
- Kya condition `i <= l` hai, taaki seat `l` gini jaaye?
- Python me kya ye `range(f, l + 1)` hai?
- Kya `total` 64-bit type hai, aur kya C use `%lld` se chhapta hai?
- Kya pehle ginti chhapti hai, phir 1 space, phir jod?
- Kya `7 7` se `1 7` aata hai?

[[code-tabs]]

JavaScript tab saadha Number use karta hai. Yahan ye surakshit hai, kyunki Number lagbhag 9 × 10^15 tak har poora number rakhta hai, aur hamara jod 10^12 se neeche rehta hai.

## Jaancho aur seekho

Chalo code ko pehle sample, `5 9`, par dry-run karte hain.

[[visual:seats-dry-run]]

| Round | i | baad me count | baad me total |
|---|---|---|---|
| start | – | 0 | 0 |
| 1 | 5 | 1 | 5 |
| 2 | 6 | 2 | 11 |
| 3 | 7 | 3 | 18 |
| 4 | 8 | 4 | 26 |
| 5 | 9 | 5 | 35 |

Phir `i` 10 ban jaata hai, aur `10 <= 9` false hai. Loop rukta hai, aur program `5 35` chhapta hai.

> **Note:** Yahan invariant hai: "seat `i` wale round ke baad `count` `f` se `i` tak ki seats ki ginti hai, aur `total` unka jod". Kisi bhi row par check karo: seat 7 ke baad seats 5, 6, 7 hain, isliye ginti 3 aur jod 18. Table bhi yahi kehti hai.

**Time complexity (samay) kya hai?** O(l - f + 1): har seat ka ek round, aur har round 2 jod karta hai. Zyada se zyada 10^6 round. Brute force O(l) hai, kyunki wo seat 1 se shuru karta hai. Formula O(1) hai.

**Space complexity kya hai?** O(1). Hum sirf `i`, `count` aur `total` rakhte hain.

**Dilchasp observations.**

- `count` ko kabhi 64 bits nahi chahiye, par `total` ko chahiye. Ek hi loop ke do variables ko alag types chahiye ho sakte hain.
- `l - f + 1` aur `(f + l) × count / 2` kisi bhi output ki jaldi jaanch dete hain. `5 9` ke liye: 5 seats, aur (5 + 9) × 5 / 2 = 35.
- Khud product `(f + l) × count` bhi `int` ki seema paar kar sakta hai, isliye formula wale jawab ko bhi 64 bits chahiye.

**Aam galtiyan.**

- Ginti ke roop me `l - f` chhapna.
- `i < l` ya `range(f, l)` likhna, jo aakhri seat kho deta hai.
- Jod ko `int` me rakhna.
- C me `long long` ko `%lld` ki jagah `%d` se chhapna.
- Dono numbers 2 lines me, ya galat order me chhapna.

**Related problems.** `fence-posts-count` wahi `+ 1` hai, bas 1 seat ki jagah `g` metre ka kadam. `fix-the-sum-loop` tumhe ek toota program deta hai jo 1 + 2 + … + `n` jodta hai, aur usme yahi do bugs dhoondhne hain: galat loop seema aur bahut chhota type.

**Interview follow-up.** Agar booking `f` se `l` tak sirf even seats le, to? Kam se kam `f` wale pehle even number se shuru karo, aur 2 ka kadam lo. Phir dono sawaal dobara poochho: pehli value kya hai, aur aakhri value kya hai? `5 9` ko haath se trace karo: seats 6 aur 8, ginti 2, jod 14.

**`f` se `l` tak dono sire milakar `l - f + 1` seats hain: loop `i <= l` tak chalao, aur jod 64 bits me rakho.**
