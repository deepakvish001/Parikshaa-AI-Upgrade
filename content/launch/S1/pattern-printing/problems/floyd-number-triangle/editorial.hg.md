## Samasya

**Mithilesh apne flower pots `n` steps wale ek stand par rakhta hai (1 ≤ n ≤ 100). Step `i` par `i` pots hain. Ek hi counter saare pots ko number deta hai aur kabhi dobara shuru nahi hota. Stand chhaapo: line `i` me step `i` ke `i` numbers hon, 2 numbers ke beech 1 space ke saath.**

```text
Input:  4
Output: 1
        2 3
        4 5 6
        7 8 9 10
```

Lesson me tumne row-column triangle chhaapa tha, jisme row `i` me `1 2 ... i` chhapta hai. Is problem ka shape wahi hai, par chhapne wali value alag hai. Har number apne theek pehle chhape number se 1 zyada hai, line badalne par bhi. To poora kaam ye tay karna hai ki code me **counter kahan rehta hai**.

## Samasya samjho

**Input.** Ek line me ek poora number `n`. Starter ise pehle hi padh chuka hai.

**Output.** Bilkul `n` lines.

- Line `i` par kitne numbers hain? Bilkul `i`. Line 1 par 1 number aur line `n` par `n` numbers.
- Line `i` kis number se shuru hoti hai? Line `i - 1` ke aakhri number ke theek baad wale se. Line 2, 2 se shuru hoti hai, line 3, 4 se, line 4, 7 se.
- Sabse aakhri number kya hai? Har step apne pots jodta hai, to ye 1 + 2 + ... + n = n × (n + 1) / 2 hai. `n = 4` ke liye ye 10 hai, aur `n = 100` ke liye 5050.
- 2 numbers ke beech kya aata hai? Bilkul 1 space. 10 ya 5050 jaise numbers me zyada digits hain, par hum unhe pad **nahi** karte. Rows columns me line up nahi hoti.
- Kya line ke pehle number se pehle space hai? **Nahi.** Baayan kinara seedha hai.

> **Note:** Judge line ke aakhir ke spaces ignore karta hai, par beech me missing space ya 2 spaces ko ignore nahi karta. `4 5 6` sahi hai, aur `456` ya `4  5 6` galat.

## Hal tak pahuncho

Ise lesson wala frame samjho: rows ke liye outer loop, row ki jagahon ke liye inner loop. Inner loop har jagah par ek number chhaapta hai. Sawaal bas itna hai ki kaun sa number.

Agar inner loop `j` chhaape, to har line 1 se dobara shuru hogi. Wo lesson ka pattern hai, hamara nahi. Hume aisa number chahiye jo lines ke paar badhta rahe. Isliye hum ek alag variable `k` rakhte hain. Use **ek baar, dono loops se pehle**, 1 set karte hain. Har baar jab number chhaapte hain, `k` chhaapte hain aur phir usme 1 jodte hain. Kyunki `k` ko kabhi koi reset nahi karta, line 2 wahin se shuru hoti hai jahan line 1 ruki thi.

**Udaharan 1:** `n = 3` → `1`, `2 3`, `4 5 6`

Kyun ye example? Ye pehla sample hai. Ye dikhata hai ki counter 2 line breaks paar karta hai bina dobara shuru hue.

**Udaharan 2:** `n = 5` → aakhri line `11 12 13 14 15` hai

Kyun ye example? Ye doosra sample hai. Aakhri line me numbers 2 digit ke ho jaate hain. Hum phir bhi unke beech 1 space chhaapte hain aur kuch extra nahi.

**Udaharan 3:** `n = 1` → `1`

Kyun ye example? Sabse chhota case. Outer loop ek baar chalta hai aur inner loop ek baar, to space kabhi aata hi nahi.

**Udaharan 4:** `n = 2` → `1`, `2 3`

Kyun ye example? Ye us counter ko pakadta hai jo har line me sirf ek baar badhta hai. Wo code `1`, `2 2` chhaapta hai, jo milta-julta dikhta hai par galat hai.

| line `i` | chhape numbers | line ke baad `k` |
|---|---|---|
| 1 | 1 | 2 |
| 2 | 2 3 | 4 |
| 3 | 4 5 6 | 7 |
| 4 | 7 8 9 10 | 11 |

**Observations.**

- Line `i` ke baad counter `1 + 2 + ... + i` baar badh chuka hota hai. To line `i`, `i × (i - 1) / 2 + 1` se shuru hoti hai. Ye formula zaroori nahi, par achha check hai.
- Counter har chhape number par bilkul ek baar badhta hai, har line par ek baar kabhi nahi.
- `n = 100` ke poore output me 5050 numbers hain, jo kisi bhi output limit se kaafi neeche hai.

### Brute force

Ek dheema par bilkul seedha tareeka: chalta hua counter bhool jao. Har line `i` ke liye pehle uske upar wale steps par kitne pots hain, ye apne chhote loop se gino: `before = 1 + 2 + ... + (i - 1)`. Phir line `i` me `before + 1`, `before + 2`, se `before + i` tak chhaapo.

```text
READ n
FOR i FROM 1 TO n:
    before ← 0
    FOR r FROM 1 TO i - 1:
        before ← before + r
    FOR j FROM 1 TO i:
        print before + j, with 1 space before it if j > 1
    print a line break
```

Ye sahi hai, aur haath se jawab check karne ka achha tareeka hai. Par ye har line par extra kaam karta hai: line `i` ke upar ka jod har baar shuru se gina jaata hai, jabki pichhli line ko wo pehle se pata tha.

### Optimal

Ek counter rakho aur use chalne do.

```text
READ n
k ← 1
FOR i FROM 1 TO n:
    FOR j FROM 1 TO i:
        IF j > 1 THEN print " "
        print k
        k ← k + 1
    print a line break
```

**Ek galat mod: outer loop ke andar `k = 1` likhna.** Har row naye sire se shuru karna saaf lagta hai. Par tab line `i` me `1 2 ... i` chhapta hai, lesson wala pattern. Sirf line 1 sahi aati hai. Theek karne ke liye `k = 1` wali line outer loop ke upar le jao.

**Ek aur galat mod: inner loop ke baad `k++`.** Yahan `k` har line par ek baar badhta hai, har number par nahi. Line 3 ban jaati hai `3 3 3`. Theek karne ke liye `k++` ko inner loop ke andar, `k` chhaapne ke theek baad rakho.

> **Note:** Space number se **pehle** chhaapo jab `j > 1`, har number ke baad nahi. Tab koi line space par khatam nahi hoti, aur use hatane ki zaroorat nahi padti.

## Code likho

Submit karne se pehle ye jaancho:

- Kya `k = 1` ek baar, outer loop se pehle likha hai?
- Kya `k++` inner loop ke andar hai, print ke theek baad?
- Kya inner loop `j` ko 1 se `i` tak chalata hai, taaki line `i` me `i` numbers hon?
- Kya space sirf tab chhapta hai jab `j > 1`?
- Kya har line line break par khatam hoti hai?
- `n = 4` ke liye kya tumhari aakhri line `7 8 9 10` hai?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample, `n = 3`, par code ka dry run karte hain.

[[visual:floyd-number-triangle-dry-run]]

| `i` | line ki shuruaat me `k` | chhapa | line ke ant me `k` |
|---|---|---|---|
| 1 | 1 | `1` | 2 |
| 2 | 2 | `2 3` | 4 |
| 3 | 4 | `4 5 6` | 7 |

Program khatam hone par counter 7 hai, jo aakhri chhape number se 1 zyada hai. Ye ek jaldi wala sanity check hai: aakhri number `k - 1` hai, aur wo `n × (n + 1) / 2` ke barabar hona chahiye.

**Time complexity (samay) kya hai?** Program 1 + 2 + ... + n numbers chhaapta hai, aur har ek par tay kaam karta hai. Ye n × (n + 1) / 2 steps hain, yaani O(n^2). `n = 100` ke liye ye 5050 numbers hain.

**Space complexity kya hai?** O(1) extra: bas `n`, `i`, `j` aur `k`. Brute force bhi time me O(n^2) hai, par lagbhag dugna kaam karta hai, kyunki har line ke upar ki rows phir se ginta hai.

**Dilchasp observations.**

- Har line ka pehla number, 1, 2, 4, 7, 11, pehle 1 se, phir 2, phir 3, phir 4 se badhta hai. Gap isliye badhta hai kyunki har line pichhli se ek lambi hai.
- Har line ka aakhri number, 1, 3, 6, 10, 15, chalta hua jod `1 + 2 + ... + i` hai.
- Tay 1-space gaps ki wajah se numbers 2 digit ke hote hi daayan kinara tedha-medha ho jaata hai. Ye theek hai.

**Aam galtiyan.**

- Har line me `k` dobara shuru karna.
- `k` ko har number ki jagah har line par ek baar badhana.
- Numbers ke beech 2 spaces, ya bilkul space nahi.
- Har line ki shuruaat me ek space.
- `k` ki jagah `j` ya `i` chhaapna.

> **Note:** Jab koi value lines ke paar chalni ho, uska variable outer loop ke bahar rehna chahiye. Jab use har line me dobara shuru hona ho, wo outer loop ke andar par inner loop ke bahar rehta hai. Ye pehle tay karo.

**Related problems.** `zero-one-triangle` wahi triangle frame use karta hai, par value `i + j` se aati hai. `upside-down-pyramid` shape badalta hai, stars se pehle spaces ke saath.

**Interview follow-up.** Agar wahi numbers chhaapne hon par line `i` daayein se baayein likhi ho, jaise `3 2` aur `6 5 4`, to kaise karoge? Line ki shuruaat, `i × (i - 1) / 2 + 1`, nikaalo aur `start + i - 1` se ulta gino. Counter wala idea tab bhi chalta hai agar pehle line ke ant par kood jao.

**Counter ko dono loops se pehle ek baar set karo, har number par ek baar badhao, aur 1 space sirf 2 numbers ke beech chhaapo.**
