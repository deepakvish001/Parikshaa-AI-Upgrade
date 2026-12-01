## Samasya

**Ek rack me `m` slots ki `n` shelves hain. Codes har shelf ke saath badhte hain, aur har shelf apne se pehle wali shelf ke ant se upar shuru hoti hai. Har poochhe gaye code `x` ke liye uski shelf aur slot (1-based) print karo, ya `-1` agar wo rack par nahi hai.**

```
Input:
3 4 3
104 118 125 139
150 162 177 181
203 219 240 266
177 203 140

Output:
2 3
3 1
-1
```

177 shelf 2 par slot 3 me hai. 203 shelf 3 ka pehla code hai. 140 139 aur 150 ke beech baithta, shelf 1 aur shelf 2 ke break par, par kisi parcel ka wo code nahi.

## Samasya samjho

Turant code par mat koodo. Grid ka matlab aam taur par 2 indexes aur 2 loops hota hai, par is grid ki ek khaas shakal hai, aur poori problem use dekhna hai.

- **Har shelf sorted hai** slot 1 se slot `m` tak.
- **Har shelf apne se pehle wali shelf ke ant se upar shuru hoti hai.** 150, shelf 2 ka pehla code, 139 se bada hai, shelf 1 ka aakhri code.
- **Ye 2 baatein milkar kehti hain: rack ko kitaab ke panne ki tarah padhne par 1 sorted list milti hai.** Shelf 1 left se right, phir shelf 2 left se right, aur aage. Clerk ne rack theek isi order me bhara.
- **Saare codes alag hain,** to ek code ka zyada se zyada 1 slot hai.
- **Jawab ek jodi hai, shelf aur slot, dono 1-based,** ya akela number `-1`.

Ye raha Sample 1 padhne ke order me. "Place" 0 se ginta hai, jaise hamara code ginega:

| place | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| code | 104 | 118 | 125 | 139 | 150 | 162 | 177 | 181 | 203 | 219 | 240 | 266 |
| shelf (from 0) | 0 | 0 | 0 | 0 | 1 | 1 | 1 | 1 | 2 | 2 | 2 | 2 |
| slot (from 0) | 0 | 1 | 2 | 3 | 0 | 1 | 2 | 3 | 0 | 1 | 2 | 3 |

Code wali row sorted hai. Aur shelf aur slot wali rows ek pattern follow karti hain: shelf har 4 places par (har `m` places par) 1 badhti hai, aur slot 0, 1, 2, 3 ginta hai aur phir se shuru hota hai. Ye `m` se bhaag aur remainder hai.

> **Note:** Interview me poochho "kya sirf har row sorted hai, ya har row pichhli row ke khatam hone ke baad shuru bhi hoti hai?" 2 aam "sorted grids" hain. Isme rows judkar 1 sorted list banti hain. Doosre me rows aur columns alag-alag sorted hain (har row aur har column badhta hai), aur rows ek doosre par chadhti hain. Doosre type ko 1 list ki tarah nahi padh sakte, aur use alag search chahiye.

**Doosra type flat kyun nahi ho sakta.** Rows `1 4 7`, `2 5 8` aur `3 6 9` wala grid lo. Har row badhti hai aur har column badhta hai, par ise row dar row padhne par `1 4 7 2 5 8 3 6 9` milta hai, jo sorted nahi: 7 2 se pehle aata hai. Us order par `x = 2` ke liye search template beech, 5, check karta hai, left hissa `1 4 7 2` rakhta hai, phir 4 aur 1 check karta hai, range khaali ho jaati hai, aur 2 kabhi nahi milta. To 1-list trick ko is problem ka extra vaada chahiye, "har row pichhli row ke ant se upar shuru hoti hai", aur isi liye upar wala Note sabse pehle wahi poochhta hai.

Hal ka dhaancha, hal jaane se pehle:

```
read n, m, q, the rack -> for each x: search the rack fast -> print "shelf slot" or -1
```

### Input ke sawaal

- Rack kitna bada? **`n · m ≤ 10^5` slots,** `n` aur `m` kam se kam 1. To rack 1 lambi shelf (`n = 1`), 1 oonchi column (`m = 1`), ya beech me kuch bhi ho sakta hai.
- Kitne sawaal? **1 se 2 · 10^5 tak.**
- Code kitna bada? **1 se 10^9 tak.** Ye 32-bit `int` me aata hai; phir bhi hum use 64-bit padhte hain.
- Kya codes alag hain? **Haan,** aur padhne ke order me strictly badhte hain.
- Kya poochha gaya code gaayab ho sakta hai? **Haan:** pehle code se neeche, aakhri se upar, ya kisi gap me, 2 shelves ke beech wale gap samet.

### Output ke sawaal

- Kitni lines? **Har sawaal ki 1, `q` lines.**
- Line par kya hai? **2 numbers, shelf aur slot, dono 1 se gine,** ya akela `-1`.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch sawaalon ke jawab haath se nikaalte hain.

**Example 1:** Sample 1, sawaal `177 203 140` → `2 3`, `3 1`, `-1`.

**Kyun ye example?** Rack square nahi hai (`n = 3`, `m = 4`), jo index formula ke liye maayne rakhta hai. 177 shelf ke beech me hai, 203 shelf ka pehla slot hai, aur 140 theek 2 shelves ke break me padta hai.

**Example 2:** `1 5` rack `5 10 15 20 25`, sawaal `25 5 30` → `1 5`, `1 1`, `-1`.

**Kyun ye example?** 1 shelf ka rack bas ek sorted list hai. Jawab ki shelf hamesha 1 hai, aur slot list me position hai.

**Example 3:** `4 1` rack `7 / 14 / 21 / 28`, sawaal `21 1` → `3 1`, `-1`.

**Kyun ye example?** Har shelf me 1 slot wala rack bhi sorted list hai, neeche ki taraf padhi. Ab slot hamesha 1 hai aur shelf position hai. `n` aur `m` ulte wala koi bhi formula yahan pakda jaata hai.

Chalo shelf 1 ke slot 1 se shuru karte hain aur Example 1 ka jawab haath se nikaalte hain, jaise subah ka staff karega: rack ko order me padho jab tak code na dikhe.

- 177 dhoondhna: shelf 1: `104`, `118`, `125`, `139`. Shelf 2: `150`, `162`, `177`. Shelf 2, slot 3 par mila.
- 203 dhoondhna: shelf 1: 4 codes, shelf 2: 4 codes, shelf 3: `203`. Shelf 3, slot 1 par mila.
- 140 dhoondhna: hum saare 12 codes padhte hain. Wahan nahi: `-1`. (Hum 150 par ruk sakte the, 140 se upar ka pehla code, kyunki codes sirf badhte hain.)

Yahi brute force hai. Ab observations:

- **Padhne ka order `n · m` codes ki 1 sorted list hai.** Sorted list dhoondhne ke baare me jo bhi pata hai, sab laagu hota hai.
- **Place `i` shelf `i / m` aur slot `i % m` hai** (sab 0 se). Har shelf me `m` slots hain, to shelf `r` se pehle ki shelves `r · m` places rakhti hain, aur place `r · m + c` shelf `r` ka slot `c` hai. `m` se bhaag usse ulta kaam karta hai.
- **Hame list kabhi banani nahi padti.** Place `i` padhne ke liye seedha `g[i / m][i % m]` padho.
- **To places `0..n · m - 1` par seedha search template har sawaal ka jawab deta hai,** lagbhag `log2(10^5) ≈ 17` steps me.

**Pehle ek galat raasta.** Rack me `n` shelves hain, to shelf ko `i / n` aur slot ko `i % n` likhna natural lagta hai. Example 1 me 177 place 6 par hai. `6 / 3 = 2` aur `6 % 3 = 0`, to code shelf 3, slot 1 print karta hai. **Lekin ye galat jawab hai!** Shelf 3, slot 1 me 203 hai. 177 shelf 2, slot 3 par hai: `6 / 4 = 1` aur `6 % 4 = 2`, har ek me 1 jodkar. **Seekh: bhaag dene wala 1 row ki lambai hai, har shelf ke slots ki ginti, `m`. Ye utni places hain jitni 1 shelf neeche jaane ke liye chhodni padti hain. Square grid par `n == m` hai aur galti chhup jaati hai, to hamesha `n ≠ m` wale grid se test karo.**

**Doosra galat raasta.** Sorted grids ke liye ek mashhoor walk hai: top-right corner se shuru karo; agar wahan ka code `x` se bada hai, left jao; agar chhota hai, neeche jao; `x` milne ya grid chhodne par ruko. Ye yahan bhi sahi hai, aur har step ek poori row ya poora column phenk deta hai. Example 1 par ye 177 ko 3 looks me dhoondhta hai: `139 < 177` (neeche), `181 > 177` (left), `177` (mila). To galat kya hai? Iska kharch har sawaal `n + m` steps hai, `log(n · m)` nahi. `316 × 316` ke square rack par ye lagbhag 632 steps hai, jo theek hai. Par 80000 slots ki 1 shelf wale rack par chhota gaayab code saare 80000 slots se left chalta hai. Aise 2 · 10^5 sawaalon ke saath ye lagbhag `1.6 · 10^10` steps hai, aur Java version 2 second ki limit ke saamne 10 seconds se kaafi zyada chalta hai. **Seekh: O(n + m) chhota dikhta hai jab tak ek side bahut badi na ho. Grid walk chunne se pehle limits jo sabse patla grid allow karti hain us par kharch check karo.** Staircase walk doosre type ke sorted grid (rows aur columns alag-alag sorted) ka sahi auzaar hai; is type ke liye 1-list wala nazariya hamesha behtar hai.

### Brute force

Seedha tareeka haath wala run hai: har sawaal ke liye har shelf ka har slot dekho.

```
for each question x:
    answer = -1
    for r = 0 .. n - 1:
        for c = 0 .. m - 1:
            if g[r][c] == x: answer = (r + 1, c + 1)
    print answer
```

Ye saaf sahi hai: ye har slot dekhta hai. Jaldi rukne wala version, `x` par ya `x` se upar ke pehle code par, abhi bhi sahi hai, aur jab `x` bada ho ya sabse upar gaayab ho tab abhi bhi slow hai.

Ye kitna slow hai? Har sawaal `n · m = 10^5` tak steps leta hai, aur `2 · 10^5` sawaal ho sakte hain: `2 · 10^10` tak steps. Hamare sabse bade tests me (80000 slots aur 2 · 10^5 zyaadatar gaayab codes) ye lagbhag `1.6 · 10^10` steps hai, aur C++ version 1-shelf rack par 1 second ki limit ke saamne lagbhag 7 seconds chalta hai, aur 1-slot rack par kaafi zyada, jahan har shelf memory me ek alag chhoti row hai.

Barbaadi kahan hai? Rack padhne ke order me sorted hai, aur scan ise poori tarah nazarandaaz karta hai. Wo rack ko codes ke thaile ki tarah dekhta hai.

### Optimal

Places `0..n · m - 1` ko course ke search template se dhoondho, bilkul sorted array ki tarah. Place `i` ki value `g[i / m][i % m]` hai.

```
lo = 0, hi = n * m - 1
while lo <= hi:
    mid = lo + (hi - lo) / 2
    code = g[mid / m][mid % m]
    if code == x: print (mid / m + 1, mid % m + 1), stop
    if code < x: lo = mid + 1
    else: hi = mid - 1
print -1 if the loop ran out
```

Loop lesson ka invariant rakhta hai: "agar `x` rack par hai, to uski place `lo` aur `hi` ke beech hai". Har move `mid` ko aur sirf un places ko chhodta hai jinka code `x` ki galat taraf hai. Jab range khaali ho jaaye (`lo = hi + 1`), `x` rack par nahi hai aur hum `-1` print karte hain. `mid` hamesha `lo` aur `hi` ke beech hai, to search kabhi rack ke bahar nahi padhta.

Chalo Example 1 ko `x = 177` ke saath chalaate hain. `n · m = 12`, to `hi = 11`.

| lo | hi | mid | mid / 4 | mid % 4 | code | compared with 177 |
|---|---|---|---|---|---|---|
| 0 | 11 | 5 | 1 | 1 | 162 | chhota, lo = 6 |
| 6 | 11 | 8 | 2 | 0 | 203 | bada, hi = 7 |
| 6 | 7 | 6 | 1 | 2 | 177 | barabar: mila |

Place 6 shelf `6 / 4 = 1`, slot `6 % 4 = 2` hai, aur usme 177 hai. Print hua: `2 3`.

`x = 203`: places 5 (162, chhota, `lo = 6`) aur 8 (203, barabar). Place 8 shelf 2, slot 0 hai: print hua `3 1`. Dhyaan do ki pehla probe shelf 1 par tha aur doosra shelf 2 par, aur search ne koi border nahi dekha. Search ke liye shelves ke beech ka border hai hi nahi; 1-list nazariye ka yahi matlab hai.

`x = 140`: places 5 (162, bada, `hi = 4`), 2 (125, chhota, `lo = 3`), 3 (139, chhota, `lo = 4`) aur 4 (150, bada, `hi = 3`). Ab `lo = 4 > hi = 3`: `-1`. Jaisa lesson ka bonus kehta hai, `lo = 4` wahi jagah hai jahan 140 jaata, shelf 2 ka pehla slot, aur wo wahan nahi hai.

Example 3, 4 × 1 rack, `x = 21`: `n · m = 4`, aur `m = 1`, to place `i` shelf `i / 1 = i`, slot `i % 1 = 0` hai. Search place 1 (14, chhota) aur phir place 2 (21) padhta hai: shelf 3, slot 1. Formula column rack ko bina special case ke sambhaalta hai, aur 1-shelf rack ko bhi, jahan har place ke liye `i / m = 0` hai.

**Kitne steps?** Har step range ka kam se kam aadha chhodta hai, jo `n · m ≤ 10^5` places se shuru hoti hai, to har sawaal zyada se zyada 17 steps. 2-step version, pehle shelf aur phir slot, lagbhag `log2(n) + log2(m)` steps leta hai, jo wahi number hai: `n · m` places ko aadha karna aur `n` shelves phir `m` slots ko aadha karna utna hi phenkte hain. Tumhe ye search half-open range ke saath bhi likha mil sakta hai, `hi = n · m` aur `while (lo < hi)`; wo kaam karta hai, par ye course har jagah 1 template rakhta hai, band wala.

> **Note:** 2 formulas `i = r · m + c` (cell se place) aur `r = i / m`, `c = i % m` (place se cell) yaad rakhne layak hain. Har language 2D array ko memory me aise hi rakhti hai, row ke baad row, aur ye bahut si grid problems me laut kar aate hain: union-find ke liye grid ko flat karna, BFS ke liye cells ko number dena, ya memory bachaane ke liye grid ko 1 array me rakhna.

**C++.**

```cpp
int total = n * m;
// for each question x:
int lo = 0, hi = total - 1, fr = -1, fc = -1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    int r = mid / m, c = mid % m;
    if (g[r][c] == x) { fr = r; fc = c; break; }
    if (g[r][c] < x) lo = mid + 1;
    else hi = mid - 1;
}
// fr >= 0: print fr + 1 and fc + 1; else print -1
```

`n * m` zyada se zyada `10^5` hai, to ye `int` me aata hai. Agar limits product ki limit ke bina har ek `n, m ≤ 10^5` allow karti, to `n * m` `10^10` ho sakta tha aur `long long` chahiye hota (aur rack waise bhi memory me na aata).

**Java.**

```java
int total = n * m;
// for each question x:
int lo = 0, hi = total - 1, fr = -1, fc = -1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    int r = mid / m, c = mid % m;
    if (g[r][c] == x) { fr = r; fc = c; break; }
    if (g[r][c] < x) lo = mid + 1;
    else hi = mid - 1;
}
// fr >= 0: print fr + 1 and fc + 1; else print -1
```

Wahi program. Java me `long[][] g = new long[n][m]` `n` alag row arrays banata hai; `g[r][c]` padhna pehle row se guzarta hai. Binary search ke liye jo har sawaal sirf lagbhag 17 cells padhta hai, iska kharch kuch nahi.

**2-step version, ye bhi theek.** Tum pehle shelf bhi dhoondh sakte ho: `x` ki shelf wo aakhri shelf hai jiska pehla code zyada se zyada `x` hai. Phir us shelf ke slots me `x` dhoondho. Dono steps binary searches hain, to ye bhi O(log n + log m) = O(log(n · m)) hai. Jaal pehle step me hai: "pehli shelf jiska pehla code kam se kam `x` hai" ek alag shelf hai, 1 se khiski hui jab tak `x` kisi shelf ko shuru na kare. Example 1 par 177 ke liye wo niyam shelf 3 (pehla code 203) chunta hai aur galat shelf me dhoondhta hai. 1-list search me aisa koi step hai hi nahi jo galat ho sake.

**Ye sahi kyun hai?** Padhne ka order strictly badhta hai, to places `0, 1, ..., n · m - 1` ke codes ek sorted list banate hain, aur sorted list par search template `x` ko jab bhi wo ho dhoondh leta hai: invariant se uski place kabhi `[lo, hi]` se bahar nahi jaati, to range tabhi khaali ho sakti hai jab `x` gaayab ho. Maps `i → (i / m, i % m)` aur `(r, c) → r · m + c` `0 ≤ c < m` ke liye ek doosre ke ulte hain, to mili place theek 1 cell hai, aur use plus 1 karke print karna 1-based shelf aur slot deta hai.

**Complexity ke dabbe.** Scan har sawaal O(n · m) hai. Staircase O(n + m) hai. O(log(n · m)) saare slots par binary search hai, aur `n · m` codes ki sorted list par comparison search ka ye sabse achha hai. Code se cell ka hash map O(n · m) me banane ke baad har sawaal average O(1) deta; wo bhi theek jawab hai, par order ko nazarandaaz karta hai aur memory kharch karta hai.

## Code likho

Agar 1-list ki tasveer aur 2 formulas saaf hain, to code chhota hai. Pehle sanity checks:

- Kya bhaag dene wala `m` hai, har shelf ke slots, `mid / m` aur `mid % m` dono me?
- Kya search places `0..n · m - 1` par chalta hai, `hi = n · m - 1` aur `while (lo <= hi)` ke saath?
- Kya ye match par rukta hai aur `-1` sirf tab print karta hai jab range khaali ho?
- Kya shelf aur slot plus 1 karke, beech me space ke saath, print hote hain?
- Kya 1-shelf rack aur 1-slot rack dono kaam karte hain? (`m = 1` har slot ko 0 banata hai; `n = 1` har shelf ko 0.)
- Kya input tez padha jaata hai, aur kya `q` jawab 1 output string me jama hote hain?

**Input size ke baare me.** Rack `m` numbers ki `n` lines me aata hai, par token reader ko lines se matlab nahi: C++ `cin >>`, Java ki `In` class aur Python ka `split()` sab numbers order me padhte hain, jo theek padhne ka order hai. Sabse bade tests me 2 · 10^5 tak sawaal hain, to output 1 string me banta hai.

**Brute force ke saath test karo.** `1 × k`, `k × 1` aur `n ≠ m` wale chhote rectangles ke random racks, aur rack par, codes ke beech aur shelf breaks par sawaalon ke saath ek stress loop search ko scan se compare karta hai. Akele square racks kabhi `i / n` nahi pakdenge; dhyaan rakho ki loop rectangles use kare.

**2D array rakhein hi kyun?** Python me tum codes ki flat list rakh kar us par `bisect_left` call kar sakte ho, aur C me rack waise bhi flat rakha hai. Is exact input ke liye wo bilkul theek program hai. Hum C++, Java aur Python me `g[r][c]` jaan-boojh kar rakhte hain: asli code me grid aksar 2D structure ki tarah aata hai jise tum copy nahi karna chahte, aur ye problem jo skill sikhati hai wo 1 index ke through 2D array padhna hai. Wahi `i / m`, `i % m` step tumhe aise grid par binary search karne deta hai jo copy karne ke liye bahut bada hai, ya jiske cells maang par compute hote hain.

[[code-tabs]]

C++ aur Java code step by step milte hain: rack ko 2D array me padho, phir har sawaal ke liye places par search template chalao aur mili place ko shelf aur slot me badlo. C version rack ko `n · m` codes ke 1 array me rakhta hai, shelf ke baad shelf, jo theek place order hai, to cell `(r, c)` `g[r * m + c]` hai. JavaScript row arrays ka array aur shelf ke liye `Math.floor(i / m)` use karta hai, kyunki numbers par `/` round nahi karta.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Har sawaal ke liye hum test ki gayi place, wo kis shelf aur slot me badalti hai, aur wahan padha code dekhte hain.

[[visual:sorting-rack-dry-run]]

177 places 5, 8 aur 6 padhta hai aur use place 6 par paata hai: shelf 2, slot 3. 203 places 5 aur 8 padhta hai aur use place 8 par paata hai: shelf 3, slot 1. 140 places 5, 2, 3 aur 4 padhta hai, range khaali ho jaati hai, aur `-1` print hota hai.

**Time complexity:** rack padhne me O(n · m), aur har sawaal O(log(n · m)), to kul O(n · m + q · log(n · m)). Limits par ye lagbhag `10^5 + 2 · 10^5 · 17 ≈ 3.5 · 10^6` simple steps hai, scan ke `2 · 10^10` tak aur 1-shelf rack par staircase ke `2 · 10^10` tak ke saamne.

**Space complexity:** rack ke liye O(n · m). Koi extra list nahi banti.

Dilchasp observations:

- **Grid bhes badli hui list ho sakta hai.** Jab rows judkar 1 sorted order banayein, to saare 1D auzaar `i / m` aur `i % m` ke through grid par kaam karte hain.
- **Bhaag dene wala row ki lambai hai.** `m`, `n` nahi, bhaag aur remainder dono me. Square tests galti chhupa dete hain.
- **Search shelf ke border nahi dekhta.** Wo ek shelf se agli par kisi bhi aur step ki tarah paar karta hai.
- **O(n + m) hamesha chhota nahi.** 1 × 80000 rack par staircase walk ek scan hai.
- **Search "mila ya nahi" se zyada batata hai.** Miss par `lo` wahan khatam hota hai jahan code jaata: bade code wala pehla slot.

Humne kaise test kiya:

- Brute force, scan, har chhota test check karta tha.
- `n ≠ m` wale racks (3 × 4, 3 × 2, 1 × k, k × 1) `n` se bhaag pakadte hain.
- Shelf ke beech ke codes wo shelf chunna pakadte hain jiska pehla code kam se kam `x` hai.
- Shelves ke pehle aur aakhri slot ke codes, aur shelves ke beech gap ke codes, borders check karte hain.
- Pehle code se neeche aur aakhri se upar ke codes check karte hain ki range dono ends par khaali hoti hai.
- 2 · 10^5 chhote gaayab codes wala 1 × 80000 rack staircase walk pakadta hai, aur 1 × 80000 aur 80000 × 1 dono racks scan pakadte hain.

Aam galtiyan:

- `i / m` aur `i % m` ki jagah `i / n` aur `i % n`.
- Shelf ko "aakhri pehla code `<= x`" ki jagah "pehla code `>= x`" se dhoondhna.
- Band template me `hi = n · m` se shuru karna, jo aakhri slot ke 1 aage padh sakta hai.
- 0-based shelf aur slot print karna.
- Staircase walk isliye use karna ki "ye grid search hai", patle racks check kiye bina.

Is chapter ke related problems: `roll-number-lookup` (seedhi sorted list par wahi search), `rotated-shelf-search` (ek aur list jo index formula `(s + piv) % n` se padhi jaati hai) aur `kth-of-two-sorted-lists` (ek binary search jo 1 list ki values par nahi hai).

Interview follow-ups:

- **Agar sirf har row aur har column sorted ho, aur rows ek doosre par chadhein to?** Tab padhne ka order sorted nahi, aur top-right corner se staircase walk classic jawab hai, O(n + m) me.
- **Rack par kitne codes `x` se kam hain?** Wo lower bound hai: wahi template `ans = n · m` aur "pehli place jiska code `>= x`" (`ans = mid; hi = mid - 1`) ke saath, O(log(n · m)) me.
- **k-th sabse chhota code kya hai?** Place `k - 1`: shelf `(k - 1) / m`, slot `(k - 1) % m`. Koi search hi nahi.
- **Agar rack column dar column rakha ho to?** Tab place `i` row `i % n`, column `i / n` hai, aur ab bhaag dene wala sach me `n` hai, 1 column ki lambai.
- **Agar `n · m` `10^10` ho sakta ho par codes ek formula follow karein to?** Tab rack store nahi kar sakte, par places par binary search abhi bhi kar sakte ho, jab tak kisi bhi place ka code nikaal sako; `i`, `lo` aur `hi` ke liye 64-bit use karo.

**Revision card:** judti rows = 1 sorted list; places `0..n · m - 1` par seedha search template `g[i / m][i % m]` padhkar; match par jawab `(i / m + 1, i % m + 1)`; har ek O(log(n · m)); `m` se bhaag do, `n ≠ m` se test karo.

**Jab sorted grid 1 sorted list ki tarah padha jaaye, to rows aur columns me sochna band karo: places dhoondho, aur jawab ko `/ m` aur `% m` se wapas cell me badlo.**
