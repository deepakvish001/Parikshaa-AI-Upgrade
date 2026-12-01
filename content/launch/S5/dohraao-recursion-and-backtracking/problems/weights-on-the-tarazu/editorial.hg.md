## Samasya

**`n ≤ 24` weights aur left palde par `x` gram dal di hai. Un tareekon ko gino jinme har weight right palde par, dal ke saath left palde par, ya box me jaata hai, aur tarazu balance ho jaata hai.**

```text
Input        Output
2 100        2
100 200
```

Akela 100 g ka weight right palde par 100 g dal ko balance karta hai. 200 g ka weight right palde par aur 100 g wala dal ke saath bhi balance karta hai. Koi aur placing kaam nahi karti, to jawab 2 hai.

## Samasya samjho

Seedhe code par mat koodo. Ye revision ki samasya hai: module ke do ideas iske andar chhupe hain, aur statement dono me se kisi ka naam nahi leta. Hamara pehla kaam unhe pehchaanna hai.

> **Note:** Timed round me limits hi sabse badi clue hoti hain. Yahan `n ≤ 24` hai aur har weight ke **teen** choices hain. Kuch bhi likhne se pehle `3^24` nikaalo. Wahi ek number poora plan tay karta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` **weights** milte hain. Weight `i` ka wazan `w_i` gram hai. Barabar gram repeat ho sakte hain, par har weight ek **alag cheez** hai.
- Dal, `x` gram, hamesha **left palde** par baithti hai.
- Har weight theek ek **teen jagahon** me se ek par jaata hai: right palda, left palda (dal ke saath), ya box.
- Tarazu tab **balance** hota hai jab `x + (weights on the left pan) = (weights on the right pan)`.
- Hum balance karne wali placings ko **ginte** hain. Unhe print nahi karte.
- Do placings tab alag hain jab **koi weight** alag jagah par ho.

Ek chhota trick balance ke niyam ko aasaan bana deta hai. Har weight ko ek **sign** do: right palde par ho to `+1`, left palde par ho to `-1`, box me ho to `0`. Left palde ke weights ko niyam ki doosri taraf le jao:

```text
x + (left-pan weights) = (right-pan weights)
x = (right-pan weights) - (left-pan weights)
x = sum of sign[i] * w[i]
```

To ek placing tabhi balance karti hai jab uska **signed total** `x` ho. Ab se hum sirf signed totals ki baat karenge: right palda plus me gina jaata hai, dal wala palda minus me, box kuch nahi.

Koi logic likhne se pehle, us function ki shakal likhte hain jise hum bharenge:

```cpp
long long countWays(const vector<long long>& w, long long x) {
    // return how many sign choices (+1, -1, 0 for each weight) give a signed total of x
}
```

Abhi body nahi pata. Par input (weights aur `x`), output (ek ginti) aur uska type pata hai.

### Input ke baare me sawaal

- Kya `n` 1 ho sakta hai? **Haan.** Tab 3 placings hain, aur zyada se zyada ek balance kar sakti hai (weight right palde par, jab `w_1 = x`).
- Kya do weights barabar ho sakte hain? **Haan.** Wo phir bhi do weights hain, aur unhe aapas me badalne se alag placing banti hai.
- Kya `x` saare weights ke jod se bada ho sakta hai? **Haan.** Tab kuch balance nahi karta aur jawab 0 hai.
- Kya `x` 0 ho sakta hai? **Nahi.** `x ≥ 1`: grahak hamesha kuch dal chahta hai. Isse hum "kya khaali palda ginega?" wale sawaal se bach jaate hain.
- Kya koi weight 0 gram ka ho sakta hai? **Nahi.** Har `w_i ≥ 1`.

### Numbers ke baare me sawaal

- Ek signed total kitna bada ho sakta hai? Kisi bhi disha me **`24 · 10^9 = 2.4 · 10^10`**. Ye `2^31 - 1 = 2147483647` paar karta hai, to totals ko 64 bits chahiye.
- Jawab kitna bada ho sakta hai? `3^24 = 282429536481` se kam, jo saari placings ki ginti hai. 1 g ke 24 weights aur `x = 1` ke saath ye `27114249960` hai. Ye bhi `2^31` paar karta hai.
- Kya jawab kabhi 0 hota hai? **Haan.** Jaise jab saare weights even hon aur `x` odd: har signed total even hota hai.

### Output ke baare me sawaal

- Ek number? **Haan**, ginti.
- Koi modulo? **Nahi.** Sahi ginti 64 bits me aa jaati hai.

> **Note:** Yahan do alag values ko 64 bits chahiye: **signed totals** (`2.4 · 10^10` tak) aur **ginti** (lagbhag `2.8 · 10^11` tak). Jo learner pehli theek karta hai aur doosri bhool jaata hai, wo har chhota test pass karta hai aur bade tests me fail hota hai.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Module ka pehla idea **pick or skip** recursion hai. Yahan usme ek chhota badlaav hai: har weight ki do nahi, teen branches hain. Weight `i` par khade ho kar teeno jagah aazmao. Jab har weight ki jagah tay ho jaaye, hamare paas ek poori placing hai, tree ka ek **leaf**. Ye pehle sample, weights `[100, 200]`, ka tree hai, har box me signed total ke saath. Teen branches, left se right, hain right palda (`+`), dal palda (`-`) aur box (`0`).

```text
                           (i=0, s=0)
              +100 /          | -100          \ box
          (1, 100)         (1, -100)           (1, 0)
         /   |    \        /   |    \         /   |   \
     (2,300)(2,-100)(2,100) (2,100)(2,-300)(2,-100) (2,200)(2,-200)(2,0)
```

Neeche ki row me `3^2 = 9` leaves hain, totals 300, -100, 100, 100, -300, -100, 200, -200 aur 0 ke saath. Do leaves 100 dikhaate hain, to jawab 2 hai. Pehla hai "+100, box": 100 g ka weight right palde par. Doosra hai "-100, +200": 100 g ka weight dal ke saath aur 200 g ka weight right palde par.

Speed dhoondhne se pehle teen examples dekhte hain.

```text
n = 1, x = 3, w = [5]   ->  0
```

**Kyun ye example?** Ye sabse chhota input hai jiska jawab 0 hai. Weight akele me bahut bhaari hai, aur ek hi weight ke saath dal ke paas rakhne ko kuch nahi bachta. Jo solution "koi placing hai" ke liye 1 print karta hai, wo turant galat hai.

```text
n = 3, x = 1000, w = [500, 500, 1000]   ->  4
```

**Kyun ye example?** Isme do barabar weights hain. Placing "1000 aur pehla 500 right par, doosra 500 dal ke saath" aur placing "1000 aur doosra 500 right par, pehla 500 dal ke saath" **alag** hain, kyunki har jagah alag weight baitha hai. Jo idea duplicates hata deta hai, ya har total ko ek hi baar ginta hai, wo yahan 3 print karta hai.

```text
n = 4, x = 25, w = [1, 3, 9, 27]   ->  1
```

**Kyun ye example?** 3 ki powers khaas hain: 1 se 40 tak har wazan **theek ek** tareeke se tola ja sakta hai, yahan `25 = 27 - 3 + 1`, matlab 27 right palde par aur 3 dal ke saath (aur 1 right palde par, 9 box me). Ye dikhata hai ki dal wala palda sirf sajawat nahi hai: uske bina 25 ban hi nahi sakta.

Kuch observations:

- **Observation 1:** jawab sirf placing ke **signed total** par depend karta hai, aur total ek seedha jod hai. Jod ko kram se fark nahi padta, to hum weights ki list ko kahin bhi kaat kar do hisson ko jod sakte hain.
- **Observation 2:** barabar weights ki wajah se **kai placings ek hi total share karti hain**. Sahi ginti un sab ko ginti hai.
- **Observation 3:** tree me `3^n` leaves hain. `n = 12` ke liye ye `531441` hai, tez. `n = 24` ke liye lagbhag `2.8 · 10^11`, namumkin.
- **Observation 4:** `3^24 = 3^12 · 3^12`. Jo kaam hum afford nahi kar sakte, wo do afford hone wali maatraon ka **gunaa** hai. Ye is samasya ke doosre idea ka signal hai: do chhoti searches aur unke beech ek match.

### Brute force

Chalo index 0 se shuru karke har placing aazmaate hain. Recursion `i`, agla weight jise rakhna hai, aur `s`, ab tak ka signed total, saath le jaati hai:

```python
def count_from(i, s):
    if i == n:
        return 1 if s == x else 0
    return count_from(i + 1, s + w[i]) + count_from(i + 1, s - w[i]) + count_from(i + 1, s)
```

Leap of faith se ispar bharosa karo. **Vaada:** `count_from(i, s)` batata hai ki weights `i..n-1` ko rakhne ke kitne tareeke poora total `x` banate hain, jab `i` se pehle ke weights ka jod pehle se `s` hai. `i == n` par rakhne ko kuch nahi bacha, to ek tareeka hai (kuch mat rakho) aur wo tabhi chalta hai jab `s == x`. `i < n` ke liye, weight `i` teen me se theek ek jagah jaata hai, aur har call ek jagah ke tareeke ginti hai. Teeno groups overlap nahi karte aur milkar har placing cover karte hain, to unka jod hi jawab hai.

Pehle sample par `count_from(0, 0)` 13 calls karta hai aur total 100 wale do leaves dhoondhta hai. Ye sahi hai. Par ye saare `3^n` leaves dekhta hai. `n = 24` ke liye wo `2.8 · 10^11` hai; `10^9` calls per second par bhi ye lagbhag paanch minute chalega. **Seekh: har item ke teen choices do choices se kahin tez badhte hain. `n = 24` aur teen choices ke saath, ek tree ka sawaal hi nahi.**

Kya pruning bacha sakti hai, jaise backtracking chapter me bachaya tha? Asal me nahi. "Total `x` paar kare to ruk jao" jaisa niyam surakshit nahi, kyunki baad ka weight dal wale palde par jaakar total ko wapas neeche la sakta hai. Har branch aakhir tak `x` tak pahunch sakti hai.

### Optimal

Weights ko ek **left half** `w[0..mid-1]` aur ek **right half** `w[mid..n-1]` me kaato, `mid = n / 2` ke saath. Saare weights ki har placing left half ki ek placing aur right half ki ek placing ka jod hai. Uska signed total left hisse ke total aur right hisse ke total ka jod hai. Agar left hisse ka total `s` hai, to poori placing tabhi balance karti hai jab right hisse ka total `x - s` ho.

```text
whole placing  =  left half part  +  right half part
      x        =        s         +      x - s
```

To plan ye hai:

1. Left half ki **saari** `3^mid` placings ke signed totals list karo.
2. Right half ki **saari** `3^(n - mid)` placings ke signed totals list karo.
3. Har left total `s` ke liye **gino** ki kitne right totals `need = x - s` ke barabar hain, aur wo ginti jodo.

Ye **meet in the middle** hai: do searches, ek-ek dono siron se, cut par milti hain.

Step 1 aur 2 wahi teen-branch recursion hain, ek baar me ek half par chalti hui. Use range `[i, end)` aur ab tak ka total milta hai, aur wo har leaf par total store karti hai:

```python
def collect_sums(w, i, end, s, out):
    if i == end:
        out.append(s)
        return
    collect_sums(w, i + 1, end, s + w[i], out)  # right pan
    collect_sums(w, i + 1, end, s - w[i], out)  # dal pan
    collect_sums(w, i + 1, end, s, out)         # box
```

**Vaada:** `collect_sums(w, i, end, s, out)` `w[i..end-1]` ki har placing ke total `t` ke liye `s + t` append karta hai, har placing ke liye ek baar. `i == end` par "kuch nahi" ki akeli placing ka total 0 hai, to ye `s` append karta hai. `i < end` ke liye, weight `i` theek teen me se ek jagah hai, aur har call un placings ko cover karti hai jinme weight `i` ek jagah hai. Har placing theek ek baar store hoti hai.

Wo leaf jahan half ka har weight box me rehta hai, uska total 0 hai. Use list me rehna chahiye: wo "ye half kisi palde par kuch nahi rakhta" ko darshata hai, aur kai achhi placings theek yahi karti hain.

Step 3 ko "kitne right totals `need` ke barabar hain?" ka tez jawab chahiye. Pichhle stages ke do tools kaam karte hain:

- **Sort aur do binary searches.** Right totals sort karo. Ab `need` ki saari copies ek block me saath baithti hain. Lower bound pehli position deta hai jiski value `≥ need` hai, upper bound pehli jiski value `> need` hai. Block ka size unka antar hai. C++ me `equal_range` dono deta hai.
- **Ek hash map** har right total se uski ginti tak. Python me `Counter(right)` ise ek line me banata hai.

C++, Java, C aur JavaScript references sort karte hain; Python reference `Counter` use karta hai, kyunki Python me likhi aadhe million binary searches dheemi hain. Dono same ginti dete hain.

```cpp
sort(right.begin(), right.end());
long long total = 0;
for (long long s : left) {
    long long need = x - s;
    auto range = equal_range(right.begin(), right.end(), need);
    total += range.second - range.first;
}
```

#### Index 0 se haath se chalao

Pehla sample chalate hain: `w = [100, 200]`, `x = 100`. Yahan `n = 2`, to `mid = 1`: left half `[100]` hai aur right half `[200]`.

`collect_sums(w, 0, 1, 0, left)` ke frames:

```text
collect_sums(i=0, s=0)        place w[0] = 100
  collect_sums(i=1, s=100)    i == end: store 100      left = [100]
  collect_sums(i=1, s=-100)   i == end: store -100     left = [100, -100]
  collect_sums(i=1, s=0)      i == end: store 0        left = [100, -100, 0]
```

`collect_sums(w, 1, 2, 0, right)` ke frames:

```text
collect_sums(i=1, s=0)        place w[1] = 200
  collect_sums(i=2, s=200)    store 200                right = [200]
  collect_sums(i=2, s=-200)   store -200               right = [200, -200]
  collect_sums(i=2, s=0)      store 0                  right = [200, -200, 0]
```

Ab matching, us kram me jisme left totals store hue:

```text
left total 100:   need = 100 - 100 = 0     found 1   total = 1
left total -100:  need = 100 + 100 = 200   found 1   total = 2
left total 0:     need = 100 - 0 = 100     found 0   total = 2
```

Jawab 2 hai. Pehla match hai "100 g right palde par, 200 g box me". Doosra hai "100 g dal ke saath, 200 g right palde par". Teesre left total, 0, ko 100 ka right hissa chahiye, aur right half 100 nahi bana sakta: wo sirf 200, -200 ya 0 bana sakta hai.

#### Doosre sample par haath se chalao

`w = [500, 500, 1000]`, `x = 1000`, `mid = 1`. Left half `[500]` `500, -500, 0` store karta hai. Right half `[500, 1000]` ki 9 placings hain. Unke totals, us kram me jisme recursion unhe store karti hai:

```text
1500, -500, 500, 500, -1500, -500, 1000, -1000, 0
```

Sort karne par: `[-1500, -1000, -500, -500, 0, 500, 500, 1000, 1500]`.

```text
left total 500:   need 500    block of 500 has size 2    total = 2
left total -500:  need 1500   block of 1500 has size 1   total = 3
left total 0:     need 1000   block of 1000 has size 1   total = 4
```

Jawab 4 hai. Pehli line dekho: right half 500 **do** tareekon se banata hai, "500 right par, 1000 box me" aur "500 dal ke saath, 1000 right par". Dono me se har ek, "pehla 500 right palde par" ke saath judkar, ek alag poori placing hai. Jo search sirf "kya 500 hai?" poochhti hai, wo 1 jodti hai aur 3 par khatam hoti hai.

#### Galat raaste jo dekhne layak hain

**Galat raasta 1: sirf do jagah.** Kai learners "weights" padhte hi aam subset samasya sochte hain: har weight ya to use hua ya nahi. Isme dal wala palda bhool jaate hain. Pehle sample par ye sirf "100 right par" dhoondhta hai aur 1 print karta hai. `[1, 3, 9, 27]` aur `x = 25` par ye 0 print karta hai. **Seekh: har item ke choices statement se gino, yaad se nahi. Yahan teen hain.**

**Galat raasta 2: haan/nahi search.** `if need in set(right): total += 1` likhna natural lagta hai, aur ye har us test ko pass karta hai jahan saare right totals alag hain. Doosra sample hi ise tod deta hai. **Seekh: do lists ke beech matches ginte waqt barabar values ke block ka size jodo, 1 nahi.**

**Galat raasta 3: `int` ginti.** Signed totals 64-bit banaye gaye kyunki statement ne unke baare me chetaya tha. Samples par ginti chhoti dikhti hai, to wo `int` hi reh jaati hai. 1 g ke 24 weights aur `x = 1` ke saath sahi ginti `27114249960` hai, aur `int` use ghuma kar galat number bana deta hai. **Seekh: sabse bada jawab jaancho, sirf sabse badi input value nahi.**

**Galat raasta 4: poora tree.** Saare 24 weights par seedhi teen-branch recursion sahi aur bahut chhoti hai. Wo `2.8 · 10^11` leaves bhi hai. **Seekh: jab ek tree bahut bada ho, poochho kya wo do chhote trees ka gunaa hai.**

#### Ye sahi kyun hai: ek chhota proof

Maano `L` left totals ki list hai aur `R` right totals ki, dono repeats ke saath. Har poori placing `P` ko jodi (left half par `P`, right half par `P`) se jodo. Ye poori placings aur jodiyon (ek left placing, ek right placing) ke beech ek-se-ek match hai: har poori placing ek jodi deti hai, aur har jodi wapas judkar theek ek poori placing banti hai. `P` ka total dono hisson ke totals ka jod hai. To balance karne wali placings ki ginti un jodiyon `(a, b)` ki ginti hai jinme `total(a) + total(b) = x`. Total `s` wali ek tay left placing `a` ke liye, achhe `b` theek wo right placings hain jinka total `x - s` hai, aur unki ginti `R` me `x - s` ke block ka size hai. Ise har `a` par, yaani `L` ki har entry par, jodne se jawab milta hai. Recursion half ki har placing theek ek baar list karti hai, jaisa vaade ne dikhaya, to na kuch do baar gina jaata hai na kuch chhootta hai.

#### Kitni gehri, kitni tez, kitni memory?

Recursion half ke har weight par ek level jaati hai, to zyada se zyada `12 + 1 = 13` frames gehri hai. `h` weights wala half `(3^(h+1) - 1) / 2` calls karta hai: `h = 12` ke liye `797161` calls.

Har half ke `3^12 = 531441` totals hain. Ek list sort karne me lagbhag `531441 · 20 ≈ 10^7` steps lagte hain, aur matching har left total ke liye lagbhag 20 steps ki do binary searches karti hai, aur `2 · 10^7` steps. Ye C++ aur Java me ek second se bahut kam hai. `Counter` wala Python reference bhi ek second se kaafi kam me chalta hai.

Memory do lists hain: 8 bytes ke lagbhag `10^6` numbers, kareeb 8 MB.

> **Note:** C++, Java, C aur JavaScript references **left** totals bhi sort karte hain. Sahi hone ke liye iski zaroorat nahi, par tab `need = x - s` lagataar ghatta hai, to binary searches right list me kram se chalti hain aur jo memory padhti hain wo pehle se cache me hoti hai. Same plan, tez run.

#### Beech me hi kyun, aur odd n ka kya?

Koi bhi cut sahi hai; proof ne kabhi use nahi kiya ki cut kahan hai. Cut sirf kharcha badalta hai. Left par `h` weights ke saath kaam lagbhag `3^h + 3^(n - h)` hai. `n = 24` ke liye:

```text
h = 6:   3^6  + 3^18  =  about 3.9 · 10^8
h = 10:  3^10 + 3^14  =  about 4.8 · 10^6
h = 12:  3^12 + 3^12  =  about 1.1 · 10^6
```

Bada half kharcha tay karta hai, to sabse achha cut dono halves ko barabar banata hai. Odd `n` ke liye, jaise `n = 23`, halves me 11 aur 12 weights hain. Hamara code `mid = n / 2` use karta hai, to extra weight right half ko milta hai. Jab `n = 1`, left half khaali hai: uski akeli placing "kuch nahi" hai, total 0, aur saara kaam right half karta hai. Ye case hamare tests me hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya `collect_sums` me **teen** calls hain, `+w[i]`, `-w[i]` aur bina badlaav ke? Haan.
- Kya ye total **sirf** leaf `i == end` par store karta hai, taaki har placing ek baar store ho? Haan.
- Kya har half ki "sab box me" wali placing store hoti hai? Haan: wo raasta hai jo hamesha teesri branch leta hai.
- Kya matching se pehle right totals **sort** (ya map me gine) hote hain? Haan.
- Kya hum **block size** jodte hain, 1 nahi? Haan.
- Kya totals, `need` aur ginti 64-bit hain? Haan.
- `n = 1` ke liye `collect_sums(w, 0, 0, 0, left)` sirf 0 store karta hai. Kya ginti phir bhi sahi aati hai? Haan.

Python, C++ aur Java references `need`, `found` aur `total` ko naam wale variables me rakhte hain, taaki dry run har match dikha sake. Java totals ko list ki jagah `3^h` size ke `long[]` me ikattha karta hai, taaki aadhe million numbers ki boxing na ho. C reference `malloc` ke saath yahi karta hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha: sign wala trick aur cut.

## Jaancho aur seekho

Chalo code ko pehle sample par chalte dekhte hain. Pehle left half ke leaves 100, -100 aur 0 store karte hain, phir right half ke leaves 200, -200 aur 0. Phir har left total right me apna saathi dhoondhta hai.

[[visual:tarazu-dry-run]]

### Time complexity kya hai?

`h` weights wala half `O(3^h)` calls karta hai. Uske totals sort karna `O(3^h · h)` hai, aur matching binary search ke saath `O(3^h · h)` ya hash map ke saath average `O(3^h)` hai. `h ≈ n / 2` ke saath Time complexity `O(3^(n/2) · n)` hai: `n = 24` ke liye lagbhag `10^7` steps, poore tree ke `2.8 · 10^11` leaves ke muqable.

### Space complexity kya hai?

Dono lists `3^mid + 3^(n - mid)` totals rakhti hain: `O(3^(n/2))`, `n = 24` ke liye lagbhag `10^6` numbers. Recursion zyada se zyada 13 frames use karti hai, `O(n)`.

### Dilchasp observations

- Sign wale trick (`+1`, `-1`, `0`) ne do palde wale tarazu ko ek akele jod me badal diya. "Do taraf" wali kai paheliyan aasaan ho jaati hain jab sab kuch equation ki ek taraf le aao.
- Meet in the middle ko fark nahi padta ki har item ki kitni branches hain. Do branches ke saath ye `2^40` ko `2^20 + 2^20` me kaatta hai; yahan ye `3^24` ko `3^12 + 3^12` me kaatta hai. Kaam ka square root hi asli baat hai.
- Recursion wahi pick or skip recursion hai, ek extra branch ke saath. Achha recursive function apni range `[i, end)` arguments me leta hai, taaki wo bina badlaav har half par chal sake.
- 3 ki powers unke jod ke aadhe tak har wazan ke liye theek ek tareeka deti hain. Ye balanced ternary system hai, aur isi wajah se purani dukaanein 1, 3, 9 aur 27 ke weights rakhti thin.
- "Total `x` paar kar gaya" wali koi pruning surakshit nahi, kyunki dal wale palde ka weight total wapas la sakta hai.

### Aam galtiyan

- Teen ki jagah do branches (dal wala palda bhoolna, ya box bhoolna).
- Haan/nahi search (`set`, `binary_search`) jo block size ki jagah 1 jodti hai.
- `int` ginti: ye lagbhag `2.7 · 10^10` tak ja sakti hai.
- C++ ya Java me `int` totals: `10^9` ke 12 weights pehle hi `2^31` paar kar dete hain.
- Binary searches se pehle right totals sort karna bhoolna.
- `n = 24` ke liye poora `3^n` tree chalana.

### Hamare tests kaunse edge cases jaanchte hain

`n = 1` (khaali left half), ek weight jo madad nahi kar sakta (jawab 0), saare weights even aur `x` odd, 3 ki powers (theek ek tareeka), bahut badi ginti wale barabar weights (1 g ke 24 weights, jawab `27114249960`), `10^9` ke 24 weights (sums `2^31` se bahut aage), `x` saare weights ke jod ke barabar (sirf "sab kuch right palde par"), `x` har total se bada (jawab 0), odd `n`, aur sirf teen numbers se bani values, jo barabar totals ke bade blocks banati hain.

### Interview follow-ups

- "Ginti nahi, balance karne wali ek placing print karo." Har total ke saath store karo ki half kaise rakha gaya (ek base-3 code). Jab left total ko saathi mile, dono codes jodo.
- "Agar har weight phir bhi ek hi palde par jaaye, par dal kisi bhi palde par ja sake?" Tab `x` aur `-x` dono chalte hain. Total `x` aur total `-x` wali placings gino aur jodo.
- "`x` ke sabse paas wala wazan dhoondho jo tola ja sake." Har left total ke liye sorted right totals me `x - s` ke aas-paas binary search karo aur sabse achha antar rakho.
- "Agar saare weights chhote hon, jaise zyada se zyada 100 gram?" Tab totals `-2400` aur `2400` ke beech hain, aur total ke hisaab se ginti ki ek table, weight dar weight bhari, `O(n · 4801)` me kaam karti hai. Ye idea tum dynamic programming stage me miloge.
- "Kya half ki lists pehle se sorted bana sakte hain?" Haan: ek aur weight ke saath, nayi list purani sorted list ki teen shifted copies (`+w`, `-w`, `0`) ka merge hai. Tab sort ki zaroorat nahi aur matching two pointers se ho sakti hai.

**Reflection: is samasya ne module ke do tools jode. Teen-branch recursion kuch weights ki har placing list karti hai, aur meet in the middle `3^24` leaves ke ek tree ko `3^12` ke do trees me kaatta hai, jinhe sorted list me barabar totals gin kar milaya jaata hai.**
