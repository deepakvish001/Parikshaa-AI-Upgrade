## Samasya

**`1 ≤ x ≤ 10^12` wale har number `x` ke liye, poore numbers `a` aur `b` ke wo pairs gino jinme `1 ≤ a ≤ b` aur `a³ + b³ = x` ho.**

```
Input:
4
1729
9
35
10

Output:
2
1
1
0
```

1729 = 1³ + 12³ = 9³ + 10³, to iske 2 tareeke hain. 9 = 1³ + 2³ aur 35 = 2³ + 3³, dono ka 1 tareeka hai. 10 ka koi nahi: 1 + 8 = 9 aur 8 + 8 = 16, aur kuch bhi 10 par nahi girta.

## Samasya samjho

Apne shabdon me: Kumbakonam ka maths club mashhoor taxi wali kahani yaad karta hai. Hardy ne kaha tha ki taxi number 1729 bore hai, aur Ramanujan ne jawab diya ki ye wo sabse chhota number hai jo 2 alag tareekon se 2 cubes ka sum hai. Club ab doosre numbers check karta hai. Har `x` ke liye hum positive cubes ke wo unordered pairs ginte hain jo jodkar `x` banate hain. Pair `1³ + 12³` aur pair `12³ + 1³` ek hi pair hain, isiliye statement `a ≤ b` maangta hai.

Jo phrases maayne rakhte hain:

- **"`1 ≤ a ≤ b`".** Dono numbers kam se kam 1 hain, to `0³` allowed nahi: 8 = 0³ + 2³ nahi ginta. Aur `a = b` allowed hai: 2 = 1³ + 1³ 1 tareeka hai, aur 16 = 2³ + 2³ 1 tareeka hai.
- **"`x ≤ 10^12`".** Ye search ka size tay karta hai. Agar `b³ ≤ x ≤ 10^12`, to `b ≤ 10^4`, kyunki 10^4 ka cube theek 10^12 hai. To har mumkin `a` aur `b` 1 aur 10^4 ke beech hai.
- **"`t ≤ 100`".** Sirf 100 numbers hain. Har number par lagbhag 10^4 steps aaraam se chal sakte hain, par 10^8 nahi.
- **Values.** `x` aur cubes 10^12 tak jaate hain. Ye `int` range se bahut aage hai, to C++ aur Java me har cube `long long` ya `long` me nikaalna hoga.

Ye dekhna madad karta hai ki cubes kitni tezi se badhte hain:

| `b` | 1 | 2 | 3 | 5 | 10 | 12 | 100 | 1000 | 10000 |
|---|---|---|---|---|---|---|---|---|---|
| `b³` | 1 | 8 | 27 | 125 | 1000 | 1728 | 10^6 | 10^9 | 10^12 |

`b = 10000` tak cube sabse bade `x` tak pahunch chuka hai. To jitne cubes hume kabhi chahiye honge unki list me sirf 10^4 entries hain.

**Statement me chhupa ishaara.** Cubes ke saath limit `x ≤ 10^12` hi ishaara hai. Cube itni tezi se badhta hai ki uska root chhota hota hai: 10^12 ka cube root sirf 10^4 hai. Jab bhi statement kisi power par badi limit de, limit ka root lo: agar root chhota hai, to tum 1 unknown ki har value try karke doosra nikaal sakte ho. Ye brute force hai, par chhoti range par brute force, jo aksar 800 problem ka poora solution hota hai.

> **Note:** Koi chaalaak formula dhoondhne se pehle limit ka root lo. Cube par 10^12 ki limit matlab sirf 10^4 candidates; square par 10^18 ki limit matlab 10^9 candidates, jo pehle hi bahut zyaada hai.

## Hal tak pahuncho

**Pehla sawaal:** agar hum `a` fix kar dein, to `b` ke kitne choices bachte hain? Theek 1: `b³` ko `x - a³` hona chahiye, to `b` `x - a³` ka cube root hai, agar wo poora number ho. To hume bas har `a` try karna hai, aur har `a` ke liye 1 number check karna hai. Chalo ise chhote cases par test karte hain.

**Example 1:** `x = 9` → 1.

**Kyun ye example?** `a = 1` try karo: baaki 9 - 1 = 8 hai, aur 8 = 2³, to `b = 2`. Ye `a ≤ b` wala pair hai. `a = 2` try karo: baaki 9 - 8 = 1 hai, jo 1³ hai, par tab `b = 1 < a = 2`. Ye wahi pair hai, ulta likha hua. To `a` ko `b` se aage nikalne se pehle rokna hoga, warna hum har pair do baar ginenge.

**Example 2:** `x = 1729` → 2.

**Kyun ye example?** `a = 1, 2, 3, ...` se guzro. `a = 1` par baaki 1728 = 12³ hai: ek pair. `a = 9` par baaki 1729 - 729 = 1000 = 10³ hai: doosra pair. `a = 10` par baaki 729 = 9³ hai, par ab `b = 9 < 10`, doosre pair ka mirror. `a = 12` par baaki 1 = 1³ hai, pehle ka mirror. To search wahan rukni chahiye jahan `a` `b` se bada hone wala ho.

**`a` theek kahan rukta hai?** Hume `a ≤ b` chahiye. Kyunki cubes number ke saath badhte hain, `a ≤ b` wahi hai jo `a³ ≤ b³`, aur `b³ = x - a³`. To `a³ ≤ x - a³`, yaani **`2 · a³ ≤ x`**. `x = 1729` ke liye `2 · 9³ = 1458 ≤ 1729`, to `a = 9` try hota hai; `2 · 10³ = 2000 > 1729`, to search `a = 10` se pehle ruk jaati hai. Theek 2 pairs gine jaate hain.

**Example 3:** `x = 16` → 1.

**Kyun ye example?** `a = 1`: baaki 15 hai, cube nahi. `a = 2`: baaki 16 - 8 = 8 = 2³ hai, to `b = 2 = a`. Ye pair `2³ + 2³` hai. `a = 2` ka test `2 · 8 = 16 ≤ 16` hai: ye barabari ke saath sach hai. Bound ko barabari allow karni chahiye, warna ye pair kho jaata hai.

**Example 4:** `x = 10` → 0.

**Kyun ye example?** `a = 1`: baaki 9 hai, cube nahi. `a = 2` try nahi hota, kyunki `2 · 8 = 16 > 10`. Jawab 0. Ek number cubes ke 2 sums ke beech ho sakta hai aur kisi se match na kare.

**Example 5:** `x = 87539319` → 3.

**Kyun ye example?** Ye 3 tareekon wala sabse chhota number hai: 167³ + 436³, 228³ + 423³ aur 255³ + 414³. Loop `a` ko 1 se tab tak try karta hai jab tak `2 · a³ ≤ 87539319`, yaani `a = 352` tak, aur cube wala baaki theek `a = 167`, `228` aur `255` par paata hai. Ginti 2 se zyaada ho sakti hai, to jawab asli ginti hai, YES ya NO nahi.

**Lalchaane wala galat mod.** Bahut log loop `for (a = 1; 2 * a * a * a < x; a++)` likhte hain. Ye same dikhta hai, aur har sample par sahi jawab deta hai, kyunki kisi sample me `a = b` wala pair nahi. **Lekin ye galat jawab deta hai!** `x = 16` ke liye loop `2 · 8 < 16` check karta hai, jo false hai, to `a = 2` kabhi try nahi hota, aur program 1 ki jagah 0 print karta hai. Yahi `x = 2`, `x = 54`, `x = 2000`, aur har `x = 2 · a³` ke saath hota hai. Bug ek hi character ka hai: `<=` ki jagah `<`. Hidden tests me ye numbers hain.

### Brute force

Sabse seedhi search har pair try karti hai. `a` ko 1 se upar le jao, aur har `a` ke liye `b` ko `a` se upar le jao jab tak `a³ + b³ ≤ x`. Wo pairs gino jinka sum `x` ke barabar hai.

```
count = 0
a = 1
while a^3 + a^3 <= x:
    b = a
    while a^3 + b^3 <= x:
        if a^3 + b^3 == x: count += 1
        b += 1
    a += 1
```

Ye saaf taur par sahi hai, aur ise cube roots ki bilkul zaroorat nahi: ye har us pair `a ≤ b` ko dekhta hai jiska sum abhi bhi `x` ho sakta hai. Par 10^12 ke paas wale `x` ke liye `a` aur `b` dono lagbhag 10^4 tak jaate hain, to ye 1 number ke liye lagbhag 5 · 10^7 pairs try karta hai. 100 numbers ke liye ye 5 · 10^9 steps hain: kisi bhi language me bahut slow. Ise hum fast solution ko kuch hazaar tak ke `x` par check karne ke liye rakhte hain.

### Optimal

`a` fix karo, aur `b` ko dhoondhne ki jagah nikaalo.

```
for each x:
    count = 0
    for a = 1, 2, 3, ... while 2 * a^3 <= x:
        rest = x - a^3
        if rest is a perfect cube: count += 1
    print count
```

**Proof ki ye har pair theek ek baar ginta hai.** `a³ + b³ = x` wala koi bhi pair `a ≤ b` lo. Tab `2 · a³ ≤ a³ + b³ = x`, to ye `a` loop ke andar hai, aur iske liye `rest = b³`, ek perfect cube: pair gina jaata hai. Har `a` zyaada se zyaada 1 `b` deta hai, kyunki `rest` ka cube root ek hi number hai. Aur gine gaye `a` ke liye hamesha `b³ = rest = x - a³ ≥ a³`, to `b ≥ a`: koi mirror pair nahi gina jaata.

**Barabari wala chhota trace.** `x = 2000` lo. `a = 1`: baaki 1999, cube nahi. `a = 2`: baaki 1992, nahi. Aise hi `a = 9` tak: baaki 1271, nahi. `a = 10`: bound check `2 · 1000 = 2000 ≤ 2000` hai, true, to hum ise try karte hain: baaki 1000 = 10³, `a = b = 10` wala pair. `a = 11`: `2 · 1331 = 2662 > 2000`, ruko. Ginti 1. Akela pair theek boundary par baitha hai.

**"rest perfect cube hai" kaise test karein?** 2 safe tareeke hain.

1. **Cubes ka set.** Input padhne se pehle `1³, 2³, ..., 10000³` ko hash set me daalo. Tab `rest in CUBES` 1 lookup hai. Hamara Python version yahi karta hai.
2. **Correction ke saath integer cube root.** Floating point se `b = round(cbrt(rest))` nikaalo, phir integer checks se use theek karo: jab tak `b³ > rest`, `b` ghatao; jab tak `(b + 1)³ ≤ rest`, `b` badhao. Tab `rest` theek tab cube hai jab `b³ = rest`. Hamare C++, Java, C aur JavaScript versions yahi karte hain.

**Correction kyun?** Ek `double` me lagbhag 15 ya 16 sahi digits hote hain, aur cube root function jo sabse paas ka `double` de sake wo deta hai, hamesha exact poora number nahi. Isse bhi bura, `pow(rest, 1.0 / 3)` exponent bhi sahi nahi le paata: 1.0 / 3 0.333...3 ki tarah store hota hai, 1/3 se thoda kam. `rest = 1728` ke liye ye 11.999999999999998 deta hai. Integer me cast karne par ye 11 ban jaata hai, aur `11³ = 1331 ≠ 1728`: pair `1³ + 12³` chhoot jaata hai. Pehle round karna, aur phir poore numbers se check karna, problem ko poori tarah hata deta hai, kyunki aakhri test `b³ = rest` me floating point bilkul nahi.

**Ye kitna tez hai?** Loop tab tak chalta hai jab tak `2 · a³ ≤ x ≤ 10^12`, to `a ≤ 7937`. Har step kuch multiplications karta hai. 100 numbers ke liye ye 10^6 se kam steps hain, jo Python me bhi second ke kuch sauven hisse lete hain.

**2 searches ki tulna karo.** 10^12 ke paas wale `x` ke liye brute force lagbhag 5 · 10^7 pairs try karta hai, jabki optimal loop zyaada se zyaada 7937 values of `a` try karta hai. Dono "sab try karo" hain, par doosra sirf 1 axis par sab try karta hai. Cube root check `b` par poore andar wale loop ki jagah le leta hai. 800 brute force ki ye sabse aam shakal hai: equation se bandhe 2 unknowns, unme se 1 loop me, doosra nikaala hua.

> **Note:** Jab loop bound kisi inequality se aaye, pehle inequality likho, yahan `a ≤ b` → `2 · a³ ≤ x`, aur uska sign code me copy karo. Phir wo case test karo jahan ye barabari ke saath sach ho.

**C++ details.** `x`, `a`, `rest` aur `b` ke liye `long long` use karo. `long long` wale `a` ke saath `2 * a * a * a` lagbhag 10^12 se neeche rehta hai, safe. Agar `a` `int` hota, to 1290 se upar ke `a` par `a * a * a` overflow hota. `llround(cbrt((double)rest))` use karo aur phir 2 correcting `while` loops.

**Java details.** Har jagah `long` use karo. `Math.round(Math.cbrt(rest))` `long` deta hai; use unhi 2 loops se theek karo. Kabhi `(long) Math.pow(rest, 1.0 / 3)` mat likho: ye wahi truncated version hai jo 1728 chhod deta hai.

**Python aur JavaScript.** Python me 10^4 cubes ka set sabse aasaan hai. JavaScript me 10^12 tak ki saari values `Number` me exact hain, to correction ke saath `Math.cbrt` kaam karta hai; lagbhag 10^4 tak ke `b` ke liye `b * b * b` bhi exact hai.

## Code likho

Type karne se pehle statement se ek checklist:

- Kya loop bound `2 · a³ ≤ x` hai, `<=` ke saath, taaki `a = b` try ho?
- Kya cube test aakhir me poore numbers se hota hai, raw floating point result se nahi?
- Kya saare cubes 64 bits me nikaale gaye hain?
- Kya har number ki 1 line hai, sirf ginti ke saath?

[[code-tabs]]

Python version cubes ka set use karta hai. Baaki versions cube root nikaal kar use theek karte hain; dono tareeke bilkul same ginti dete hain.

## Jaancho aur seekho

Chalo code ko sample 1 par dekhte hain: numbers 1729, 9, 35 aur 10.

[[visual:cube-pairs-dry-run]]

1729 ke liye loop `a = 1` (baaki 1728) aur `a = 9` (baaki 1000) par cube baaki paata hai: ginti 2. 9 ke liye ye `a = 1` par baaki 8 paata hai: ginti 1. 35 ke liye loop `a = 1` (baaki 34, nahi) aur `a = 2` (baaki 27, haan) try karta hai: ginti 1. 10 ke liye sirf `a = 1` try hota hai, baaki 9 cube nahi: ginti 0. 4 jawab milte hain.

Pehle samples chalao. Loop bound me `<` ke saath bhi saare 3 pass hote hain, aur isiliye wo kaafi nahi. Phir haath se kuch numbers check karo jo har galat idea ko todne ke liye chune gaye hain:

- `2`, `16`, `54`, `2000`: har ek `2 · a³` hai. Jawab 1 hai. Strict bound `<` 0 print karta hai.
- `999998011906 = 2 · 7937³`: 10^12 se neeche sabse bada `x = 2 · a³`. Iske pair ko `a` ki bilkul aakhri value chahiye.
- `1729` aur `87539319`: 2 aur 3 tareeke. Truncated `pow` cube root inme se kuch chhod deta hai.
- `1000000000000`: khud 10^12, jo 10^4 ka cube hai. `a ≥ 1` ke saath iska koi pair nahi: jawab 0.

Phir stress test: bahut saare random chhote numbers par brute force vs hamara solution, jinme aadhe se zyaada `a³ + b³` ki tarah banaye gaye hain taaki jawab aksar 1 ya zyaada ho.

```
for i in $(seq 1 300); do
  echo "$i 50 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Saare 300 rounds match hue. `./ref` ki jagah strict bound ke saath loop bilkul pehle round me ruk gaya: 50 random numbers me kam se kam 1 `a ≤ 14` wala `2 · a³` tha.

Submit karne se pehle aise bugs dekhne ki ek sasti trick hai: kuch `x` ke liye loop ne jo aakhri `a` try kiya use print karo. `x = 16` ke liye wo 2 hona chahiye, aur `x = 2000` ke liye 10. Agar tumhara loop 1 aur 9 print kare, to uska bound 1 kam hai. Isme 1 minute lagta hai, aur ye theek wahi jagah check karta hai jahan bug rehta hai.

> **Note:** Loop bound me off-by-one error sirf boundary value par fail hota hai. Random tests use lambe samay tak chhod sakte hain. Boundary case hamesha haath se jodo: yahan, wo number jiska akela pair `a = b` wala ho.

**Time complexity:** har number par O(x^(1/3)), zyaada se zyaada lagbhag 7937 steps, to kul O(100 · 7937).

**Space complexity:** cube-root version ke liye O(1), cubes ke set ke liye O(10^4).

Dilchasp baatein:

- **1 unknown fix karna 2-dimensional search ko 1-dimensional bana deta hai.** Doosra unknown nikaala jaata hai, dhoondha nahi jaata.
- **Limit ka root search ka size hai.** Cube ke neeche 10^12 sirf 10^4 hai.
- **Floating point achha andaaza hai, kabhi aakhri jawab nahi.** Round karo, phir poore numbers se pakka karo.

Aam galtiyan:

- `<=` ki jagah `2 * a * a * a < x` likhna, jo `a = b` wale pairs kho deta hai.
- Bina correction ke `(long) pow(y, 1.0 / 3)` se cube root lena.
- `a * a * a` ko 32-bit `int` me nikaalna.
- `a ≤ b` bound ke bina `a` ko `b` tak ya 10^4 tak chalana, jo har pair do baar ginta hai.

**Ye problem jo jaal sikhata hai: loop bound 1 step pehle ruk jaata hai.** Shart `a ≤ b` `2 · a³ ≤ x` banti hai, aur `<=` ki jagah `<` type karna theek `a = b` wale pairs phenk deta hai. Kisi sample me aisa pair nahi, to galat loop sab pass kar leta hai, aur `x = 16` par fail hota hai. Har submit se pehle bound ko statement se inequality ki tarah likho, check karo ki usme barabari shaamil hai ya nahi, aur wo value test karo jo use theek barabar banati hai.

Related problems: is chapter ka `step-count-ranges` bhi inclusive bound sahi karne ke baare me hai, aur S3 ka pehle wala `small-range-brute-pair` ek aur search hai jahan limits use itna chhota banati hain ki har value try ho sake.

Interview follow-ups:

- **Agar `a` aur `b` 0 bhi ho sakein?** Tab cube `x = b³` bhi `0³ + b³` ki tarah ginta hai. `a` ko 0 se shuru karo aur set me entry `0³ = 0` jodo.
- **Agar `x` 10^18 tak jaaye?** Tab `a` lagbhag 7.9 · 10^5 tak jaata hai. 100 numbers ke liye ye abhi bhi theek hai, par `2 · a³` aur `(b + 1)³` overflow nahi hone chahiye: 10^18 signed 64-bit integer me fit hota hai, par dhyaan se nikaalo, ya sorted array aur binary search ke saath set lookup use karo.
- **Agar hume `a³ - b³ = x` chahiye?** Tab `b` seedhe `x` se bandha nahi: `a³ - b³ ≥ 3b² + 3b + 1`, to `b` lagbhag `x / 3` ke square root tak hai. Phir se, bound inequality se lo, phir loop chalao.
- **Agar pairs bhi print karne hon?** Loop me mile pairs `(a, b)` ki list rakho. Wo `a` ke badhte order me aate hain, aur isliye `b` ke ghatte order me. 10^12 se neeche zyaada se zyaada 3 pairs hote hain, to output chhota rehta hai.

**1 unknown fix karo aur doosra nikaalo, search ka size limit ke root se lo, aur inequality ka `<=` loop me copy karo: 1 kam wala bound theek edge case kho deta hai.**
