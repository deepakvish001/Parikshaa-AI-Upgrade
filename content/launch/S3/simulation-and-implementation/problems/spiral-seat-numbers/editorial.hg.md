## Samasya

**`n × m` hall ki seats top-left kone se shuru hokar clockwise spiral me 1 se `n · m` tak numbered hain. `n` aur `m` `10^9` tak hain; `q` sawaalon ka jawab do: `P r c` (seat `(r, c)` ka number) aur `S k` (seat `k` ki row aur column).**

```
Input:
4 5 6
P 1 1
P 2 5
P 3 3
S 20
S 14
P 4 1

Output:
1
6
19
3 2
2 1
12
```

4 × 5 hall aise numbered hai:

```
 1  2  3  4  5
14 15 16 17  6
13 20 19 18  7
12 11 10  9  8
```

## Samasya samjho

Ye problem simulation ki tarah shuru hoti hai aur formula par khatam hoti hai. Statement ek chaal batata hai: daayen jao, mudo, neeche jao, mudo, aur aise hi. Chhote hall ke liye hum bilkul yahi kar sakte the. Par hall me `10^18` seats ho sakti hain, isliye chaal khud bahut lambi hai. Is case ke liye is chapter ka rule: jab simulation bahut lamba ho, uski banawat dekho aur formula dhoondho. Hum phir bhi checklist se shuru karte hain, kyunki formula ko chaal se bilkul milna chahiye.

Apne shabdon me: exam halls spiral me numbered hain, aur invigilators ko dono taraf jaana hai, seat se uske number tak aur number se uski seat tak.

**Statement se checklist.**

1. **Shuru.** Seat 1 row 1, column 1 par hai.
2. **Disha ka order.** Upar ke saath daayen, daayen side me neeche, neeche ke saath baayen, baayen side me upar.
3. **Mudna.** Jab agli seat hall se bahar ho ya uska number pehle se ho, tab clockwise mudo.
4. **Rings.** 1 poore chakkar ke baad chaal andar ki ring par isi tarah chalti hai.
5. **Ant.** Har seat ko 1 number milta hai, 1 se `n · m` tak.
6. **2 tarah ke sawaal.** `P r c` number maangta hai; `S k` seat maangta hai.

**State.** Brute force ke liye state chalne wala hai: position, disha, aur kaunsi seats numbered hain. Tez solution me koi chaal hi nahi; har sawaal ka jawab sirf `n`, `m` aur sawaal se aata hai. Hume seat ka sahi **saar** dhoondhna hai: wo kis ring par hai, aur us ring par kitna aage.

Limits sab kuch tay karti hain:

- `n` aur `m` `10^9` tak: hum hall ko store ya chal nahi sakte. Har sawaal par `O(1)` ya `O(log)` kaam chahiye.
- `n · m` `10^18` tak: har seat number ko 64-bit integer chahiye. `10^18` `long long` ki seema lagbhag `9.2·10^18` se neeche hai, isliye 64 bits kaafi hain.
- `q` 30000 tak: har sawaal `O(log)` pal bhar ka hai.

> **Note:** "`10^9` rows tak" ke saath "ek chaal simulate karo" signal hai: chaal definition hai, algorithm nahi. Use chhote cases par formula dhoondhne aur check karne ke liye use karo.

Hal ka dhaancha:

```
P r c: ring d -> seats before ring d -> steps along ring d -> number
S k:   ring d (binary search) -> steps along ring d -> side -> row, column
```

## Hal tak pahuncho

Chalo upar wale 4 × 5 hall ko padhte hain.

**Example 1:** 4 × 5 hall ki bahar ki ring.

**Kyun ye example?** Ye dikhata hai ki 1 chakkar 4 seedhe raaste hain, aur har kona theek 1 raaste ka hai. Row 1 me seats 1 se 5 hain. Right column 6, 7, 8 (rows 2 se 4) se aage badhta hai. Bottom row 9, 10, 11, 12 (columns 4 se 1) se wapas jaati hai. Left column 13, 14 (rows 3 aur 2) se upar jaata hai. Ye 5 + 3 + 4 + 2 = 14 seats hain, jo `2 · (4 + 5) − 4` hai: charon 4 sides, 4 kone ek-ek baar gine.

**Example 2:** andar ki ring, rows 2 aur 3, columns 2 se 4.

**Kyun ye example?** Ye dikhata hai ki andar ki ring bas `2 × 3` ka chhota hall hai, usi tarah numbered par 15 se shuru. Uski top row 15, 16, 17 hai, uske right column me sirf 18 hai, uski bottom row 19, 20 wapas jaati hai, aur uske left column me koi seat nahi bachi (kone le gaye). To andar ki ring me 6 seats hain, phir se `2 · (2 + 3) − 4`.

**Example 3:** 1 column wala hall, `6 × 1` (sample 2), aur `5 × 3` hall (sample 3).

**Kyun ye example?** Patli rings. `6 × 1` hall me poori ring 1 column hai: chaal seat 1 se seat 6 tak neeche jaati hai aur bas. Formula `2 · (h + w) − 4` `2 · 7 − 4 = 10` kahega, jo galat hai: sirf 6 seats hain. `5 × 3` hall me bahar ki ring me 12 seats hain, aur andar ki ring column 2, rows 2 se 4 hai: 3 seats ka ek akela column, neeche jaate hue 13, 14, 15 numbered. Har formula ko inpar bhi chalna chahiye.

**Corner cases**, coding se pehle likhe hue:

- 1 row ya 1 column ka hall.
- Andar ki ring jo 1 row ho (jaise `3 × 5`) ya 1 column (jaise `5 × 3`).
- 1 seat ki centre ring (odd squares, jaise `3 × 3`).
- Even square, jiska centre `2 × 2` hai.
- `10^18` ke paas seat numbers.

### Brute force

Bilkul wahi karo jo statement kehta hai. Numbers ka grid rakho, shuru me sab 0. (1, 1) par daayen ki taraf mooh karke khade ho. `k` 1 se `n · m` tak: `k` likho, abhi ki disha me agli seat dekho, aur agar wo hall se bahar hai ya numbered hai, to clockwise mudo. Phir har sawaal ka jawab grid se padh kar do, ya ek list se jo batati hai har number kahan gaya.

```
r, c, dir = 1, 1, right
for k = 1 .. n*m:
    num[r][c] = k; where[k] = (r, c)
    if next seat in dir is outside or numbered: turn clockwise
    step
```

Ye saaf taur par sahi hai, aur chhote halls par tez formulas check karne ka hamara auzaar hai. Par `10^9 × 10^9` hall me `10^18` seats hain: na grid mumkin hai na chaal. Kuch store kiye bina seat 1 se poochhi gayi seat tak chalna bhi 1 sawaal ke liye `10^18` steps tak leta hai.

### Optimal

**Step 1: kaunsi ring?** Rings ko bahar se number karo: ring 0 bahar ki ring hai, ring 1 agli, aur aise hi. Seat `(r, c)` ring `d` par hai jahan

```
d = min(r − 1, c − 1, n − r, m − c)
```

Ye sabse paas ki deewar tak uski doori hai. 4 × 5 hall me seat (3, 3) ki dooriyaan 2, 2, 1, 2 hain, to `d = 1`: andar ki ring. Ring `d` ki deewarein row `top = d + 1`, row `bottom = n − d`, column `left = d + 1` aur column `right = m − d` hain, aur ring `h = n − 2d` rows aur `w = m − 2d` columns ka hall hai.

**Step 2: ring `d` se pehle kitni seats?** Chaal har ring ko agli shuru karne se pehle khatam karti hai. Bahar ki `d` rings andar ke `(n − 2d) × (m − 2d)` block ke alaava sab kuch dhakti hain. To

```
before(d) = n · m − (n − 2d) · (m − 2d)
```

Rings par koi jod nahi, patli ring ka koi special case nahi: andar jo bacha use gino aur ghatao. 4 × 5 hall ki ring 1 ke liye: `20 − 2 · 3 = 14`. Ring 1 par seat numbers 15 se shuru hote hain, jaise humne dekha.

**Step 3: apni ring par kitna aage?** Ring ki pehli seat uska top-left kona hai. 4 sides ko usi order me check karo jisme chaal unhe chhooti hai, aur pehli matching par ruko:

```
if r == top:     off = c − left                          (top row, going right)
elif c == right: off = (w − 1) + (r − top)               (right column, going down)
elif r == bottom: off = (w − 1) + (h − 1) + (right − c)  (bottom row, going left)
else:            off = 2(w − 1) + (h − 1) + (bottom − r) (left column, going up)
```

Jawab `before(d) + off + 1` hai. (3, 3) ke liye: `d = 1`, `top = 2`, `bottom = 3`, `left = 2`, `right = 4`, `w = 3`, `h = 2`. Row 3 `top` nahi, column 3 `right` nahi, row 3 `bottom` hai: `off = 2 + 1 + (4 − 3) = 4`. To seat `14 + 4 + 1 = 19` hai. Picture se match karta hai.

Ye order patli rings ko bina special case ke kyun sambhaalta hai? 1-row ring me `top == bottom` hai, aur us par har seat pehle check `r == top` se pakdi jaati hai: chaal sirf daayen jaati hai. 1-column ring me `left == right` hai, aur top ke neeche ki har seat doosre check `c == right` se pakdi jaati hai: chaal sirf neeche jaati hai. Kyunki hum sides ko chaal ke order me test karte hain, patli ring baad ke checks tak pahunchti hi nahi.

**Galat mod: pehle rows check karna.** Checks ko "2 rows, phir 2 columns" me group karna lalchaata hai: `top`, `bottom`, `left`, `right`. Kam se kam 2 seat chaudi har ring ke liye ye wahi jawab deta hai, kyunki 4 kone phir bhi sahi sides ko milte hain. **Lekin ye galat jawab deta hai!** 1-column ring par `left` aur `right` ek hi column hain, isliye `left` check un seats ko pakad leta hai jinhe chaal right side me neeche jaate hue chhooti hai. Sample 2 ke `6 × 1` hall me seat (4, 1) ko `off = 0 + 5 + (6 − 4) = 7` aur number 8 milta hai, sirf 6 seats ke hall me. Sahi jawab 4 hai. Ulti galti, pehle columns check karna, 1-row rings ko isi tarah todti hai.

**Step 4: doosri disha, `S k`.** Pehle ring: hume wo aakhri ring chahiye jo seat `k` par ya usse pehle shuru hoti hai, yaani sabse bada `d` jisme `before(d) < k`. Jab `d` 1 badhta hai, `before(d)` ek poori ring badhta hai, isliye ye badhta hua hai, aur hum `d` ko 0 se `(min(n, m) − 1) / 2` tak binary search kar sakte hain, jo sabse andar ki ring hai. Phir `o = k − 1 − before(d)` ring par steps ki ginti hai, aur hum sides ko arithmetic se usi order me chalte hain:

```
if o <= w − 1:                 (top,  left + o)
elif o <= (w − 1) + (h − 1):   (top + o − (w − 1),  right)
elif o <= 2(w − 1) + (h − 1):  (bottom,  right − (o − (w − 1) − (h − 1)))
else:                          (bottom − (o − 2(w − 1) − (h − 1)),  left)
```

`S 20` ke liye: `before(1) = 14 < 20`, aur ring 2 hai hi nahi (`(4 − 1) / 2 = 1`), to `d = 1`. `o = 5`, `w = 3`, `h = 2`. `5 > 2`, `5 > 3`, `5 <= 5`: bottom row, column `4 − (5 − 2 − 1) = 2`. Seat 20 (3, 2) par hai. Patli rings ko phir kuch special nahi chahiye: 1-row ring par `o` zyaada se zyaada `w − 1` hai, aur 1-column ring par zyaada se zyaada `h − 1`, isliye baad ki branches tak pahuncha hi nahi jaata.

> **Note:** "Andar jo bacha use gino aur ghatao" closed form paane ka aksar sabse aasaan tareeka hai. Ring sizes `2(h + w) − 4` ka jod patli rings par toot-ta hai; `n · m − (n − 2d)(m − 2d)` kabhi nahi.

**Galat mod: har sawaal par spiral chalna.** Jo program hall store kiye bina seat 1 se poochhi gayi seat tak chalta hai, wo lagbhag koi memory nahi leta aur sahi hai. `10^9 × 10^9` hall par centre ke paas ki seat lagbhag `10^18` steps door hai. Ye seconds nahi, sadiyaan hain.

**Galat mod: sizes ke liye `int`.** `n`, `m`, `r`, `c` aur `d` har ek `int` me aata hai, to unhe wahin rakhna aur sirf jawab ko `long` banana safe lagta hai. Par `before(d)` unhe guna karta hai: `n + m` hi `2·10^9` tak hai, 2147483647 se zyaada, aur `d · (n + m)` `10^18` tak pahunchta hai. Java me `int` operands ke saath `2 * d * (n + m)` `int` me compute hota hai aur ghoom jaata hai, `long` me badalne se pehle hi. Bahar ki rings se door ki har seat galat aati hai.

**C++ details.** `n`, `m`, `r`, `c` aur `k` ko shuru se `long long` me padho, aur `before` ko lambda likho jo `n` aur `m` capture kare. Tab har product 64-bit hai. 4 values ka `min` `min(min(a, b), min(c, d))` hai.

**Java details.** `static long n, m` aur `static long before(long d)`. Unke saath guna hua har literal `long` ban jaata hai kyunki 1 taraf `long` hai. Ek `static` helper `seatOf(r, c)` main loop chhota rakhta hai.

**JavaScript details.** `10^18` `2^53` se bahut upar hai, isliye JavaScript reference har value ke liye `BigInt` use karta hai; plain numbers seat numbers ko round kar dete.

## Code likho

Type karne se pehle code ko checklist aur steps se milao:

- Kya `d` 4 dooriyon ka minimum hai, 1-based rows aur columns ke saath?
- Kya `before(d) = n · m − (n − 2d)(m − 2d)` 64 bits me compute hota hai?
- Kya 4 sides chaal ke order me check hoti hain: top, right, bottom, left?
- Kya binary search **sabse bada** `d` dhoondhta hai jisme `before(d) < k`, `hi = (min(n, m) − 1) / 2` ke saath?
- Kya aakhri jawab `before(d) + off + 1` hai (`+ 1` kyunki seats 1 se shuru hoti hain)?

[[code-tabs]]

C++ code `P` sawaalon ka jawab 4-way `if` chain se deta hai aur `S` sawaalon ka binary search aur waisi hi ulti chain se, sab `long long` me. Java code `P` wala hissa helper `seatOf` me rakhta hai. Python code me helpers `before`, `where` aur `ring_of` hain, isliye main loop upar ki 2 recipes jaisa padhta hai.

## Jaancho aur seekho

Chalo sample 1 chalaate hain.

[[visual:spiral-dry-run]]

(1, 1) ring 0 par hai, usse pehle 0 seats, 0 steps aage: seat 1. (2, 5) ring 0 par hai aur `right` check se pakdi jaati hai: `off = 4 + 1 = 5`, seat 6. (3, 3) ring 1 par hai, usse pehle 14 seats aur 4 steps aage: seat 19. `S 20` ring 1 dhoondhta hai, 5 steps aage, bottom row par: (3, 2). `S 14` ring 0 par rehta hai, kyunki `before(1) = 14` 14 se kam nahi: 13 steps aage, jo left column par row `4 − (13 − 8 − 3) = 2` hai, to (2, 1). (4, 1) ring 0 par, bottom row par hai: `off = 4 + 3 + 4 = 11`, seat 12.

Saare 3 samples chalao. Phir patle cases haath se check karo:

- `1 × 6`: har seat ring 0 par hai, `top == bottom`, aur pehla check `off = c − 1` deta hai. Seat (1, 6) 6 hai.
- `3 × 3`, centre (2, 2): `d = 1`, `before(1) = 9 − 1 = 8`, `h = w = 1`, pehla check: `off = 0`, seat 9.
- `4 × 4`, seat 16: `before(1) = 16 − 4 = 12 < 16`, ring 1 `2 × 2` hai, `o = 3`, jo bottom row par column `3 − (3 − 1 − 1) = 2` hai: (3, 2).

Phir chalne wale brute force ke saamne stress test, `12 × 12` tak ke random halls par:

```
for i in $(seq 1 400); do
  echo "$i 0 0 20 mixed" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Jab `n` aur `m` dono 0 hon, generator har ek ko 1 se 12 me se chunta hai, isliye lagbhag 6 me se 1 hall me akeli row ya column hai, aur kai me patli andar ki rings hain. Hamara code saare 400 seeds par match hua, aur un extra runs par bhi jo sirf sabse andar ki rings aur har ring ki pehli aur aakhri seat ke baare me poochhte hain.

> **Note:** Formula utna hi achcha hai jitne cases par tumne use check kiya. `10^9` par bharosa karne se pehle use har chhote hall shape par seedhe simulation se milao, 1 row, 1 column aur odd aur even squares samet.

**Time complexity:** har `P` sawaal `O(1)` aur har `S` sawaal `O(log min(n, m))`, lagbhag 30 steps.

**Space complexity:** output ke alaava `O(1)`.

Dilchasp baatein:

- **Chhota simulate karo, phir generalise.** 4 × 5 picture ne rings, kone aur formula `before(d)` dikhaye.
- **Ring index sabse paas ki deewar tak doori hai.** Ye spiral ko ek ke andar ek rectangles bana deta hai.
- **Sides chaal ke order me check karo.** Tab patli rings ko koi special code nahi chahiye.
- **Ghatakar gino.** `n · m − (n − 2d)(m − 2d)` har hall ke liye exact hai; ring sizes jodna nahi.
- **Binary search se ulta.** Jab formula ek taraf aasaan ho, binary search aksar doosri taraf deta hai.

Humne kaise test kiya:

- Chalne wale brute force ne har chhota hall check kiya.
- 1-row aur 1-column halls, aur 1-row aur 1-column andar ki rings wale halls, rows-first order pakadte hain.
- Centre ke paas sawaalon wale `10^9 × 10^9` halls har sawaal par chalna aur `int` sizes rokte hain.
- Har ring ki pehli aur aakhri seat par sawaal binary search ki seemayein check karte hain.

Aam galtiyan:

- Spiral chalna.
- Sides ko chaal ke order ke bahar check karna.
- `n + m` ya `before(d)` ke liye `int`.
- `+ 1` bhoolna (seats 1 se shuru) ya binary search me `<=` use karna.

Is chapter ki related problems: `robot-loop-far-steps` (ek aur chaal jo simulate karne ke liye bahut lambi hai, uski banawat se hal hoti hai) aur `tile-pattern-check` (ek aur grid ka kaam jahan har position ko uski seemaaon ke andar jaanchna hai).

Interview follow-ups:

- **Agar spiral counter-clockwise jaaye?** Rows aur columns ki bhoomika badlo: wahi formulas, `n` aur `m` aapas me badle aur `r` aur `c` aapas me badle.
- **Agar spiral centre se shuru hokar bahar jaaye?** Tab bahar se seat `k` andar se seat `n · m + 1 − k` hai, disha ulti: wahi functions se jawab do.
- **Agar chhote `n`, `m` ke liye poora numbered hall print karna ho?** Tab chaal hi best jawab hai: `O(n · m)` waise bhi output ka size hai.
- **Agar sawaal ho "ring `d` ki kitni seats rows 1 se `x` me hain"?** Side lengths use karo: top row, phir har column ka hissa. Wahi ring saar jawab deta hai.

**Revision card:** ring `d = min(r − 1, c − 1, n − r, m − c)`, `before(d) = n · m − (n − 2d)(m − 2d)`, chaal ke order (top, right, bottom, left) me side se offset. `S k` ke liye sabse bada `d` jisme `before(d) < k`, binary search se. 64-bit.

**Jab chaal bahut lambi ho, use chhote cases par shape dhoondhne ke liye use karo, phir use ek formula se badlo jise tum har chhote shape par chaal se check karo.**
