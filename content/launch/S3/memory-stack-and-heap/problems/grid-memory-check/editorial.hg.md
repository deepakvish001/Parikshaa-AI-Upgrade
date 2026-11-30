## Samasya

**Ek grid me `r` rows aur `c` columns hain, aur har cell me diye gaye type ki ek value hai: `char` (1 byte), `int` (4 bytes), `long` (8 bytes) ya `double` (8 bytes). Har plan ke liye print karo ki grid ko kitne bytes chahiye aur kya wo 256 MB me fit hota hai, jahan 1 MB = 2^20 bytes.**

```
Input:
3
1000 1000 int
5000 5000 double
20000 20000 char

Output:
4000000 FITS
200000000 FITS
400000000 TOO-BIG
```

Pehle grid me 10^6 cells hain, har ek 4 bytes ka, to use 4000000 bytes chahiye, lagbhag 4 MB. Doosre me 25 · 10^6 cells hain, har ek 8 bytes: 200000000 bytes, abhi bhi limit ke neeche. Teesre me 4 · 10^8 cells hain, har ek 1 byte, aur 400000000 bada hai 268435456 se.

## Samasya samjho

Turant code par mat koodo. Pehle statement dheere padho aur sawaal poochho.

> **Note:** Contest me har bade array se pehle ye jaanch dimaag me karte hain. "Kitne cells, har ek kitne bytes, kul kitne MB?" 10 second lagte hain aur Memory Limit Exceeded se bacha leta hai.

Statement ko tod kar dekho:

- **Cells.** `r` rows aur `c` columns ke grid me r · c cells hain.
- **Har cell ke bytes.** Type tay karta hai: 1, 4, 8 ya 8.
- **Kul bytes.** r · c · size. Yahi number print karna hai.
- **Limit.** 256 MB = 256 · 2^20 = 268435456 bytes. Jis grid ko theek itne bytes chahiye, wo fit hota hai.

Hal pata nahi, par dhaancha pata hai:

```
check(r, c, type) -> (bytes, FITS or TOO-BIG)
```

### Input ke sawaal

- Kitne plan? **1 se 10^4 tak.**
- `r` aur `c` kitne bade ho sakte hain? **Dono 10^6 tak.**
- Kaunse types? **Sirf upar ke 4 naam, bilkul aise hi likhe hue.**

### Output ke sawaal

- Byte count kitna bada ho sakta hai? **10^6 · 10^6 · 8 = 8 · 10^12.** Ye `int` (lagbhag 2.1 · 10^9) se bahut upar hai, isliye C++ me `long long` aur Java me `long` chahiye.
- Agar grid ko theek 268435456 bytes chahiye to? **Wo fit hota hai.** Jaanch "zyada se zyada" hai, "se kam" nahi.

## Hal tak pahuncho

Chalo kuch plan haath se karte hain.

**Example 1:** `1000 1000 int` → 10^6 cells · 4 = 4000000 bytes → FITS.

**Kyun ye example?** Ye roz ka case hai. Ek million `int` values lagbhag 4 MB leti hain, ye number yaad rakhne layak hai.

**Example 2:** `8192 8192 int` → 2^13 · 2^13 · 2^2 = 2^28 = 268435456 → FITS.

**Kyun ye example?** Ye theek 256 MB hai. Jo program `≤` ki jagah `<` use kare, wo yahan TOO-BIG bolta hai.

**Example 3:** `16000 16384 char` → 262144000 → FITS.

**Kyun ye example?** Ye 256 · 10^6 aur 256 · 2^20 ke beech me hai. Agar tum 1 MB ko 10^6 bytes maano, to ye grid bahut bada lagta hai, par hai nahi.

**Example 4:** `65536 65536 char` → 2^32 = 4294967296 → TOO-BIG.

**Kyun ye example?** 32 bit me 2^32 ghoom kar theek 0 ban jaata hai. `int` product wala program "0 FITS" print karta hai.

Observations:

- Jawab ek guna aur ek tulna hai. Saari mushkil **type** aur **exact limit** me hai.
- Powers of two limit ko aasan banate hain: 256 MB = 2^8 · 2^20 = 2^28 bytes.
- 2^28 bytes me 2^28 `char`, 2^26 `int` (lagbhag 6.7 · 10^7), ya 2^25 `long` ya `double` (lagbhag 3.3 · 10^7) aate hain.

### Brute force

Sochne ka sabse safe tareeka hai megabytes ko exact fraction me ginna: need / 2^20 ≤ 256. Python ye `Fraction` se kar sakta hai aur kabhi overflow nahi hota. Ye thoda dheema aur jhanjhat wala hai, par seedha sahi hai, isliye asli hal ko test karne me iska use karte hain.

### Optimal

Sirf whole numbers ki tulna karo:

```
need = r * c * size        (64-bit)
if need <= 268435456: FITS
else: TOO-BIG
```

Ye har plan me O(1) hai. Lalchane wala galat raasta C++ aur Java me hai: tum `r` aur `c` ko `int` me padhte ho, phir likhte ho `long long need = r * c * size;`. Ye safe dikhta hai, kyunki left side 64-bit hai. **Lekin ye galat jawab deta hai!** Right side pehle calculate hoti hai, `int` me, kyunki teeno values `int` hain. Store hone se pehle hi wo ghoom jaati hai. `46341 46341 char` ki asli value 2147488281 hai, par `int` product negative aata hai, to program ek negative number aur FITS print karta hai.

> **Note:** `a * b` ka type `a` aur `b` tay karte hain, left wala variable nahi. `r` aur `c` ko `long long` / `long` me padho, ya C++ me `1LL * r * c * size` aur Java me `(long) r * c * size` likho.

Doosra galat raasta megabyte ka size hai. Judges 1 MB ko 2^20 = 1048576 bytes maante hain. 10^6 lene se limit 256000000 par gir jaati hai, aur Example 3 jaise grids ko galat faisla milta hai.

Grid rehta kahan hai? 256 MB me fit hone wala grid bhi crash kar sakta hai agar tum use `main` ke andar local array banao. Local arrays stack par rehte hain, aur stack aksar sirf 8 MB ka hota hai. Bada grid C++ me global array ya `vector` me jaata hai. Java me har array pehle se heap par hota hai. Byte count batata hai ki grid fit hota hai ya nahi; use kahan rakhte ho, ye tay karta hai ki program bachega ya nahi.

## Code likho

Pehle sanity checks:

- Kya `need` 64-bit hai, aur kya `r` aur `c` guna se **pehle** 64-bit hain?
- Kya limit 256 · 1024 · 1024 hai, `256LL * 1024 * 1024` ya `256L * 1024 * 1024` ki tarah likhi hui?
- Kya tulna `<=` hai?
- Kya `long` 8 bytes ka hai? Is problem me haan, Java ki tarah. C++ me Windows par `long` sirf 4 bytes ka hai, isliye contest code `long long` likhta hai.
- JavaScript me 8 · 10^12 2^53 se neeche hai, to saadha `Number` yahan exact hai.

[[code-tabs]]

> **Note:** C++ aur Java code line by line ek jaisa hai. Sirf ek chunav matter karta hai: C++ me `long long` aur Java me `long`.

## Jaancho aur seekho

Chalo code ko pehle sample par chalate hain aur har plan ka byte count dekhte hain.

[[visual:grid-memory-dry-run]]

**Time complexity (samay):** har plan O(1), kul O(t).

**Space complexity:** output ke alawa O(1). Hum grid banate hi nahi; sirf uske bytes ginte hain.

Dilchasp observations:

- **10^6 `int` ≈ 4 MB.** Yahan se scale karo: 10^7 `int` 40 MB hai, 5000 × 5000 ka `long long` grid 200 MB.
- **Zyadatar "fit hoga ya nahi" sawaal kinare ke hote hain.** 250 MB wale asli grid kam milte hain, par wahi tay karte hain ki solution pass hoga ya nahi.
- **Array likhne se pehle uske bytes gino.** Jo program 8 · 10^12 bytes maangta hai wo koi madadgaar message nahi deta; bas mar jaata hai.

Humne kaise test kiya:

- Har type ke liye theek 268435456 bytes wale grids, aur 1 cell bade grids.
- 256 · 10^6 aur 2^28 bytes ke beech ke grids, 1 MB = 10^6 pakadne ke liye.
- 2^31 se thoda upar aur theek 2^32 bytes wale grids, `int` product pakadne ke liye.

Aam galtiyan:

- `int` values ka guna karke result 64-bit variable me rakhna.
- Exact jaanch me 1 MB ko 10^6 bytes maanna.
- `≤` ki jagah `<` likhna.

Is chapter ke related sawaal: `max-elements-in-limit` (ulta sawaal: M MB me kitni values aati hain) aur `memory-plan-pick` (sabse chhota layout chuno jo fit ho).

Interview follow-ups:

- Agar grid `vector<vector<int>>` ho to? Har row apna alag heap block hai, lagbhag 24 bytes ke hisaab-kitaab ke saath, to lagbhag 24 · r bytes jodo. 1000 rows par ye lagbhag 24 KB hai, kuch nahi; 10^6 rows ki 1 cell wali grid par 24 MB.
- Agar same size ke 3 grids chahiye? Tulna se pehle 3 se guna karo.
- Sabse bada square `int` grid kaunsa fit hota hai? 2^26 cells, aur 2^26 ka square root 2^13 = 8192 hai. To 8192 × 8192 `int` sabse bada hai: Example 2.

**Revision card:** bytes = r · c · size 64-bit me; 256 MB = 2^28 = 268435456 bytes; fit matlab ≤.

**Har bade array se pehle uska size MB me bol kar dekho. Agar nahi bol sakte, to abhi use declare karne ke liye taiyar nahi ho.**
