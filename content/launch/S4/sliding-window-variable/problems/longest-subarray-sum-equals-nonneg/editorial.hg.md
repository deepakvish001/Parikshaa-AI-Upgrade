## Samasya

**`n` rozana loads `a[1..n]` diye hain, har ek 0 ya zyada, aur ek quota `S`. Lagaataar dinon ke us sabse lambe block ki lambai print karo jiske loads ka jod theek `S` hai. Agar kam se kam 1 din ka koi block `S` nahi jodta, to `-1` print karo.**

```
Input:
8 4
2 0 3 1 0 0 4 2

Output:
5
```

Din 2 se 6 `0 + 3 + 1 + 0 + 0 = 4` kilogram le jaate hain. Ye 5 dinon ka run hai. Har lamba block din 1 (load 2) ya din 7 (load 4) jodta hai, aur uska total 4 nahi rehta.

## Samasya samjho

Turant code par mat koodo. Pehle dekhte hain ki ye problem is chapter ki baaki window problems se alag kaise hai.

- **Loads kabhi negative nahi hote.** Ek din 0 ya zyada kilogram jodta hai. Yahi ek baat sliding window ko kaam karne deti hai.
- **Zero allowed hain.** 0 load wala din total nahi badalta, par block ko 1 din lamba zaroor karta hai. Hume **sabse lamba** block chahiye, to har wo zero jo run me jud sakta hai, judna chahiye.
- **Total theek `S` hona chahiye.** "Zyada se zyada `S`" nahi aur "kam se kam `S`" bhi nahi. Jo window thodi kam ya thodi zyada hai, wo nahi ginti.
- **Block me kam se kam 1 din hai.** 0 dinon ke block ka total 0 hai, par wo run nahi hai. Ye `S = 0` par maayne rakhta hai.

Ye raha Sample 1, har din ke number ke saath, aur best run mark kiya hua:

| din | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| load | 2 | 0 | 3 | 1 | 0 | 0 | 4 | 2 |
| best run me | | haan | haan | haan | haan | haan | | |

Best run ki shakal dekho: wo **ek zero se shuru hota hai aur 2 zeros par khatam hota hai**. "Asli" kilogram, 3 aur 1, beech me baithe hain. Akela block `3 1` bhi 4 jodta hai, par wo sirf 2 din lamba hai. Dono siron ke zeros bonus ke free din hain, aur sahi hal ko wo saare ikatthe karne hain.

> **Note:** Interview me jaldi poochho ki numbers negative ho sakte hain ya nahi, aur 0 ho sakte hain ya nahi. "Non-negative" sliding window allow karta hai. "Negative ho sakte hain" use khatam kar deta hai, aur tab prefix sums ke saath hash map chahiye. "0 ho sakte hain" tay karta hai ki shrink `>` par hoga ya `>=` par. Har jawab code badal deta hai.

Hal ka dhaancha, hal jaane se pehle:

```
read n, S and a[1..n] -> walk the days once with a window -> print 1 length (or -1)
```

### Input ke sawaal

- Kitne din? **1 se 2 · 10^5 tak.**
- Load kitna bada? **0 se 10^9 tak.** 0 wale din aam hain, aur zeros ke lambe runs bhi ho sakte hain.
- Quota kitna bada? **0 se 2 · 10^14 tak.** Ye 0 ho sakta hai, aur saare dinon ke total se bada bhi.
- Kya 2 alag blocks ki sabse lambi lambai same ho sakti hai? **Haan.** Hum sirf lambai print karte hain, to farak nahi padta ki kaunsa mila.

### Output ke sawaal

- Kya print karna hai? **1 integer: 1 se `n` tak ki lambai, ya `-1`.**
- `-1` kab hai? **Jab kam se kam 1 din ke kisi block ka total theek `S` nahi.** Jaise jab `S` saare dinon ke total se bada ho, ya jab `S = 0` ho aur kisi din ka load 0 na ho.
- Totals kitne bade ho sakte hain? `2 · 10^5 · 10^9 = 2 · 10^14` tak. Ek `int` sirf `2,147,483,647` tak rakhta hai, to 10^9 ke 3 loads hi use tod dete hain. **Window total aur `S` ko 64 bits chahiye:** C++ me `long long`, Java me `long`. Jawab khud ek lambai hai, zyada se zyada `2 · 10^5`, to wo `int` me aa jaata hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch logs haath se hal karte hain.

**Example 1:** Sample 1, `a = 2 0 3 1 0 0 4 2`, `S = 4` → `5`.

**Kyun ye example?** Best run ke left sire par ek zero hai aur right sire par 2 zeros. Jo hal kisi bhi sire ke zeros phenk deta hai, use chhota run milta hai. Isme ek window bhi hai jo ek jhatke me 3 din se shrink honi chahiye (din 7 par), jo check karta hai ki shrink ek loop hai, ek single step nahi.

**Example 2:** Sample 2, `a = 0 0 5 0 0 0`, `S = 0` → `3`.

**Kyun ye example?** 0 ke quota ka matlab hai run me sirf zero wale din ho sakte hain. Window total 0 se shuru hoti hai, aur load 5 wala din use 0 se upar le jaata hai, to window ko poori khaali hokar din 3 ke baad dobara shuru hona padta hai. Ye wo case check karta hai jab window me koi din nahi bachta.

**Example 3:** Sample 3, `a = 3 4 2 5`, `S = 10` → `-1`.

**Kyun ye example?** Koi block 10 par nahi pahunchta: totals 9 se seedhe 11 par koodte hain. Jab kuch bhi match na ho tab `-1` aana chahiye, to jawab ki shuruaati value maayne rakhti hai.

**Example 4:** `a = 1 2 3 4 5`, `S = 0` → `-1`.

**Kyun ye example?** Har din total ko 0 se upar le jaata hai, to window har din khaali ho jaati hai. Khaali window ka total 0 hai, jo `S` ke barabar hai. Agar code use record kare, to 0 print hota hai. Par 0 dinon ka block run nahi hai, to jawab `-1` hai.

Chalo din 1 se shuru karte hain aur Example 1 haath se hal karte hain, pehle slow tareeke se. Har shuruaati din ke liye hum right me din jodte hain aur note karte hain kab total theek 4 hai:

- Din 1 se shuru (load 2): totals 2, 2, 5. Din 3 par hi 4 se upar, aur loads kabhi negative nahi, to wapas nahi aa sakta. Yahan se koi run shuru nahi hota.
- Din 2 se shuru (load 0): totals 0, 3, 4 (din 2 se 4, lambai 3), 4 (din 5 tak, lambai 4), 4 (din 6 tak, lambai 5), 8. Upar. Ab tak best: 5.
- Din 3 se shuru: totals 3, 4 (lambai 2), 4 (lambai 3), 4 (lambai 4), 8. Best 5 hi rehta hai.
- Din 4 se shuru: totals 1, 1, 1, 5. Koi run nahi.
- Din 5 se shuru: totals 0, 0, 4 (din 5 se 7, lambai 3), 6. Best 5 hi rehta hai.
- Din 6 se shuru: totals 0, 4 (lambai 2), 6.
- Din 7 se shuru: totals 4 (lambai 1), 6.
- Din 8 se shuru: total 2.

Sabse lamba run din 2 se 6 hai, lambai 5.

Observations:

- **Ek baar total `S` se upar gaya, to aur right chalna kabhi madad nahi karta.** Loads 0 ya zyada hain, to total sirf wahi rehta hai ya badhta hai. Isiliye upar har walk 4 se upar wale pehle total par ruki.
- **Jab start right jaata hai, to end bhi sirf right ja sakta hai.** Din 2 wala run din 6 tak pahuncha. Din 3, 4 aur 5 ki walks din 7, 7 aur 8 par ruki: pichhle stop se pehle kabhi nahi. To achhe block ka start aur end dono sirf aage badhte hain.
- **Fixed end ke liye best start sabse left wala hai jo total ko zyada se zyada `S` rakhe.** Start ko left le jaana sirf kilogram jod sakta hai, aur zero wala din jodna free me lambai deta hai. To har end din ke liye hum start ko utna left dhakelna chahte hain jitna quota allow kare.
- **Saari mushkil zeros ki hai.** Bina zeros ke har block ka total apne padosiyon se alag hai aur har end din par zyada se zyada 1 matching block hai. Zeros ke saath kai starts same total dete hain, aur hume sabse left wala rakhna hai.

**Pehle ek galat raasta.** Is chapter ke lesson me 2 templates hain. Sabse chhoti window ke liye hum **jab tak condition sach hai** tab tak shrink karte hain: `while (total >= S)`. Wo aadat mazboot hai, to yahan try karte hain: window badhao, aur jab tak total kam se kam `S` hai, agar total theek `S` hai to window record karo, phir left din hatao. Example 1 par, din 4 par window din 2 se 4 hai total 4 ke saath: hum lambai 3 record karte hain, phir din 2 hatate hain (load 0, total ab bhi 4), lambai 2 record karte hain, din 3 hatate hain (total 1). Phir din 5 aur 6 load 0 ke saath aate hain, aur total 1 hi rehta hai. **Lekin ye galat jawab hai!** Ye 3 print karta hai (din 5 se 7, baad me mila), 5 nahi. Din 2 ka zero usi pal phenk diya gaya jab total 4 par pahuncha, aur din 5 aur 6 ke zeros tab aaye jab window 3 ko pehle hi chhod chuki thi. **Seekh: sabse lambi window ke liye sirf tab tak shrink karo jab tak window tooti hui hai, jiska matlab yahan hai total `S` se upar. `S` ke barabar total achhi window hai, aur achhi window ko badhte rehne dena chahiye.**

**Doosra galat raasta.** Shrink loop ko `while (total > S)` par theek karke, koi likhta hai `if (total == S) best = max(best, r - l + 1)`. Example 4 try karo: `a = 1 2 3 4 5`, `S = 0`. Din 1 par total 1 hai, jo 0 se upar hai, to din 1 nikal jaata hai aur window khaali hai: `l = r + 1` aur total 0. Ab `total == S` sach hai, aur code `r - l + 1 = 0` record karta hai. **Lekin ye galat jawab hai!** Ye `-1` ki jagah 0 print karta hai. **Seekh: jab shrink loop ko window khaali hone tak chalne ki chhoot hai, to record karne se pehle check karo ki window me ab bhi ek din hai.**

### Brute force

Seedha tareeka upar wala slow haath ka run hai: har din se ek block shuru karo, right chalo, aur jaise hi total `S` se upar jaaye ruk jao.

```
best = -1
for i = 1 .. n:
    total = 0
    for j = i .. n:
        total += a[j]
        if total > S: break
        if total == S: best = max(best, j - i + 1)
print best
```

Ye saaf taur par sahi hai: ye har wo block dekhta hai jo `S` jod sakta hai, aur `break` sirf wahi blocks chhodta hai jinka total pehle hi `S` se upar hai, jo kabhi neeche nahi aa sakta. Ye 64-bit `total` use karta hai.

Ye kitna slow hai? Jab `S` chhota ho to `break` madad karta hai, par jab `S` bada ho to nahi. 2 · 10^5 din lo jinke loads 0 ya 1 hain aur quota aadhe dinon ke total ke barabar. Lagbhag har start se walk log ka lagbhag aadha hissa chalti hai, tab jaakar total `S` se aage jaata hai. Ye lagbhag `2 · 10^5 · 10^5 = 2 · 10^10` steps hain. C++ version hamare sabse bade test par 10 seconds se zyada chalta hai, 1 second ki limit ke saamne. Chhote tests ke liye ye achha checker hai.

Barbaadi kahan hai? Jab din `i` ki walk din `j` par rukti hai, to din `i + 1` ki walk din `i + 1` se `j` tak phir se jaati hai, wahi loads jodte hue. Un dinon ka total hume pehle se pata hai: wo purana total minus `a[i]` hai. To agli walk ko shuru se shuru karne ki zaroorat nahi.

### Optimal

**1 window** `a[l..r]` aur uska total `s` rakho. `r` ko pehle din se aakhri din tak chalao. Har naye `r` ke liye:

1. **Badhao:** `a[r]` ko `s` me jodo.
2. **Jab tak tooti hai shrink karo:** jab tak `s > S`, `a[l]` ghatao aur `l` ko 1 right le jao.
3. **Record karo:** agar `s == S` aur window me ab bhi ek din hai (`l <= r`), to `r - l + 1` ko best lambai se milao.

Step 2 ke baad `l` **sabse left wala start** hai jiske `r` tak ke block ka total zyada se zyada `S` hai. Agar wo total theek `S` hai, to ye block din `r` par khatam hone wala sabse lamba block hai jiska total `S` hai: aur left ka koi bhi start `S` se zyada total deta hai. To step 3 har end din ka best candidate dekhta hai, aur jawab unme sabse best hai.

Chalo Example 1 ko 0-based indexes ke saath chalate hain, jaise code me. `S = 4`.

| r | a[r] | jodne ke baad | shrink | window | total | best |
|---|---|---|---|---|---|---|
| 0 | 2 | 2 | kuch nahi | 0..0 | 2 | -1 |
| 1 | 0 | 2 | kuch nahi | 0..1 | 2 | -1 |
| 2 | 3 | 5 | a[0] = 2 hatao | 1..2 | 3 | -1 |
| 3 | 1 | 4 | kuch nahi | 1..3 | 4 | 3 |
| 4 | 0 | 4 | kuch nahi | 1..4 | 4 | 4 |
| 5 | 0 | 4 | kuch nahi | 1..5 | 4 | 5 |
| 6 | 4 | 8 | 0, 3, 1 hatao | 4..6 | 4 | 5 |
| 7 | 2 | 6 | 0, 0, 4 hatao | 7..7 | 2 | 5 |

Jawab 5 hai, window `1..5`, jo statement ki 1-based numbering me din 2 se 6 hai. Row 6 dekho: total 8 par kooda, aur loop ne lagaataar 3 din hataye. Uske baad window `4..6` ka total phir 4 hai, par uski lambai 3 5 ko nahi harati. Rows 4 aur 5 dekho: total 4 hi raha, aur kyunki hum sirf `> S` par shrink karte hain, window ne index 1 ka zero rakha aur indexes 4 aur 5 ke zeros paaye.

Aur Example 2, `a = 0 0 5 0 0 0`, `S = 0`: indexes 0 aur 1 total 0 aur lambai 1 aur 2 dete hain. Index 2 total ko 5 par le jaata hai, aur loop indexes 0, 1 aur 2 hata deta hai: window khaali hai (`l = 3`, `r = 2`), to kuch record nahi hota. Phir indexes 3, 4 aur 5 lambai 1, 2 aur 3 dete hain. Jawab 3 hai.

> **Note:** Record step ko dono checks chahiye, `s == S` aur `l <= r`. Doosra sirf `S = 0` par maayne rakhta hai: `S > 0` par khaali window ka total 0 hai, jo `S` nahi hai. Par `S = 0` aur bina zero din wale tests isi missing check ko pakadne ke liye hain.

**Ye tez kyun hai?** Har index window me ek baar aata hai (jab `r` us tak pahunchta hai) aur zyada se zyada ek baar jaata hai (jab `l` use paar karta hai). `r` `n` baar chalta hai aur `l` poore run me kul milakar zyada se zyada `n` baar. `for` loop ke andar `while` loop dekhne me `O(n^2)` lag sakta hai, par saare dinon par uska kul kaam zyada se zyada `n` hai. Ye lesson wala **amortised** argument hai: har pointer ki chaal poore run par gino, har step par nahi.

**C++.**

```cpp
int best = -1, l = 0;
long long s = 0;
for (int r = 0; r < n; r++) {
    s += a[r];
    while (s > S) {
        s -= a[l];
        l++;
    }
    if (s == S && l <= r && r - l + 1 > best) best = r - l + 1;
}
```

`s` aur `S` `long long` hain. Loop condition `s > S` "window tooti hui hai" wala test hai; use `while` ke andar rakhna, theek wahan jahan `l` chalta hai, lesson ka niyam hai. Jab window khaali hoti hai, `s` 0 hai aur `S` kam se kam 0 hai, to loop apne aap ruk jaata hai: `l` kabhi `r + 1` se aage nahi jaata.

**Java.**

```java
int best = -1, l = 0;
long s = 0;
for (int r = 0; r < n; r++) {
    s += a[r];
    while (s > S) {
        s -= a[l];
        l++;
    }
    if (s == S && l <= r && r - l + 1 > best) best = r - l + 1;
}
```

Java code wahi program hai. `S` ko `nextLong()` se padhna zaroori hai, kyunki wo 2 · 10^14 tak jaata hai, aur loads ko `long[]` me rakha ja sakta hai taaki `s += a[r]` kabhi types na milaaye. Java me overflow hone wala `int` crash nahi hota: wo ghoom kar negative number ban jaata hai, `s > S` false ho jaata hai, aur window shrink hona band kar deti hai. Koi warning nahi aati.

**Ye sahi kyun hai?** Ek end index `r` fix karo. Maan lo `L(r)` sabse left wala start hai jiske liye `a[L(r)] + ... + a[r] <= S`. Loads non-negative hain, to `a[x..r]` ke totals `x` ke right jaane par ghatte hain (ya same rehte hain), to `L(r)` par ya uske baad ka har start bhi zyada se zyada `S` total deta hai, aur usse pehle ka har start `S` se zyada. `r` par khatam hone wala theek `S` total ka block `L(r)` par ya uske baad shuru hona chahiye, aur aisa sabse lamba block, agar hai, to khud `L(r)` par shuru hota hai, kyunki `a[L(r)..r]` ka total kisi bhi baad wale start ke total jitna ya usse bada hai, aur zyada se zyada `S`. To `r` par khatam hone wala sabse lamba block tabhi exist karta hai jab `L(r)` se total theek `S` ho. Aage, `r` badhne par `L(r)` kabhi left nahi jaata, kyunki `a[r + 1] >= 0` jodna har total ko sirf badha sakta hai. Loop shrink step ke baad `l = L(r)` rakhta hai: wo `L(r - 1)` se shuru hota hai aur theek tab tak right chalta hai jab tak total zyada se zyada `S` na ho jaaye. Har `r` ke liye `L(r)` sahi hone se, saari record ki hui lambaiyon me sabse badi jawab hai.

**Hash map ke saath prefix sums kyun nahi?** Wo tareeka negative numbers ke saath bhi sum `S` wala sabse lamba block dhoondhta hai: har prefix sum ka pehla index store karo, aur har `r` ke liye `prefix[r] - S` dhoondho. Ye yahan bhi kaam karta hai aur `O(n)` time leta hai, par `O(n)` extra memory aur ek hash map. Non-negative loads ke saath window wahi kaam `O(1)` memory aur bina hashing ke karti hai. Window wo tool hai jo ye chapter sikhata hai, aur "non-negative" dekhte hi isi ko uthana chahiye.

**Complexity boxes.** Brute force `O(n^2)` hai. Kya sorting madad kar sakti hai? Nahi: block lagaataar dinon ka set hai, aur sorting order tod deti hai. Kya binary search madad kar sakti hai? Haan, thodi: prefix sum array ke saath, jo badhta hua hai kyunki loads non-negative hain, har `r` ke liye hum zyada se zyada `S` total wala sabse left start binary search kar sakte hain. Ye `O(n log n)` hai, ek asli "better" idea. Par window wahi search har din `O(1)` amortised me karti hai, kyunki `r + 1` ka jawab wahan se shuru hota hai jahan `r` ka jawab khatam hua. `O(n)` sabse achha mumkin hai, kyunki hume saare `n` loads padhne hi hain.

## Code likho

Agar upar wali table saaf hai, to code chhota hai. Pehle sanity checks:

- Kya shrink condition `s > S` hai, strictly bada?
- Kya record shrink loop ke **baad** hota hai, uske andar nahi?
- Kya record `l <= r` check karta hai, taaki khaali window kabhi na gine?
- Kya `best` `-1` se shuru hota hai, taaki "kabhi match nahi hua" `-1` print kare?
- Kya `s` aur `S` 64-bit hain, aur kya `S` 64-bit number ki tarah padha gaya hai?
- Kya input tez padha ja raha hai? 2 · 10^5 numbers ke liye C++ me `ios::sync_with_stdio(false)` aur Java me `In` class chahiye.

**Input size ke baare me.** 10 digits wale 2 · 10^5 loads ka log lagbhag 2.2 MB hota, jo hamare tests ki allowed size se upar hai. To sabse lambe tests chhote loads use karte hain (digits, 0 aur 1, zyaadatar zeros), aur 10^9 ke paas wale loads ke tests 8 · 10^4 dinon par rukte hain. Dono tarah ke tests totals ko `2^31 - 1` se kaafi aage le jaate hain.

**Brute force ke saamne test karo.** Window par bharosa karne ka sabse tez tareeka stress test hai: `n` 10 tak wale random logs, 0 se 3 tak ke loads taaki zeros aur matches aam hon, `S` 0 se 8 tak, aur judge ki tarah brute force. Aisa loop `>=` wala shrink kuch hi tries me pakad leta hai, kyunki lagbhag har random log me match ke bagal me ek zero hota hai. Khaali window wala bug wo tab pakadta hai jaise hi bina zero wale log par `S = 0` try kare. `int` overflow wo nahi pakdega, kyunki chhote loads chhote totals dete hain; uske liye jaan boojh kar 10^9 ke loads wala test chahiye, isiliye hidden tests me ek hai.

**Overflow kaisa dikhta hai.** 10^9 ke 3 loads aur `S = 3 · 10^9` wale test me jawab 3 hai. `int s` wala Java hal 10^9 jodta hai, phir 2 · 10^9, aur teesra jod -1294967296 deta hai: asli value minus `2^32`. Ye `S` se kam hai, to window kabhi shrink nahi hoti aur kabhi match nahi karti, aur wo `-1` print karta hai. Program chalta hai, ek theek-thaak dikhne wala number print karta hai aur galat hai.

[[code-tabs]]

C++ aur Java code step by step milte hain: `n`, `S` aur loads padho, window chalao, `best` print karo. Python version wahi loop hai; Python integers kabhi overflow nahi hote, to use koi khaas type nahi chahiye. C version `long long` aur `%lld` ke saath `scanf` use karta hai. JavaScript numbers ko 64-bit floats me rakhta hai, jo lagbhag `9 · 10^15` tak har poora number theek rakhte hain; hamare totals `2 · 10^14` se neeche rehte hain, to seedhe numbers safe hain.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain. Hum window ko badhte, total 4 se upar jaane par shrink hote, aur har baar jab total theek 4 ho aur window pehle se lambi ho tab best lambai record hote dekhte hain.

[[visual:cane-quota-dry-run]]

Total index 3 par 4 par pahunchta hai aur indexes 4 aur 5 tak 4 hi rehta hai jab window 5 din tak badhti hai. Index 6 par total 8 window se 3 din bahar dhakelta hai, aur index 7 par total 6 3 aur. Jawab 5 hai.

**Time complexity:** `O(n)`. `r` `n` baar chalta hai, aur `l` poore run me zyada se zyada `n` baar, to andar wala `while` loop kul milakar zyada se zyada `n` steps karta hai. `n = 2 · 10^5` ke liye ye lagbhag `4 · 10^5` seedhe steps hain, lambi walk wale test par brute force ke lagbhag `2 · 10^10` ke saamne.

**Space complexity:** input ke alawa `O(1)`: 2 indexes, 1 total aur best lambai. Agar loads dobara na chahiye hote to unhe ek ek karke bhi padha ja sakta tha, par left pointer ko unki zaroorat hai, to hum array rakhte hain.

Dilchasp observations:

- **Non-negative numbers total ko monotone banate hain.** Window badhana kabhi uska total nahi ghatata, aur shrink karna kabhi nahi badhata. Is chapter ki har sum window isi property par khadi hai.
- **Sabse lambi aur sabse chhoti me ek character ka farak hai.** Sabse lambi window ke liye jab tak tooti hai (`> S`) shrink karo; sabse chhoti ke liye jab tak valid hai. Galat wala use karna theek siron ke zeros phenk deta hai.
- **Exact matlab "zyada se zyada" plus ek check.** Window har end ke liye zyada se zyada `S` total wala sabse lamba block rakhti hai, aur jawab sirf un ends ko use karta hai jahan wo total theek `S` nikalta hai.
- **`S = 0` asli case hai, ignore karne wala kona nahi.** Ye task ko "zero dinon ka sabse lamba run" bana deta hai, aur yahi akela case hai jahan record karte waqt window khaali ho sakti hai.
- **Negative numbers ye sab tod dete.** Negative load ke saath `S` se upar ka total wapas neeche aa sakta tha, to `break` aur shrink dono galat hote. Tab hash map ke saath prefix sums tool hain.

Humne ise kaise test kiya:

- Brute force ne, har start try karke, har chhota test check kiya.
- Akele load ke dono taraf zeros wale logs, aur match ke baad zeros, `>=` par shrink ko pakadte hain.
- Bina zero din ke `S = 0`, aur 0 se upar load wala akela din `S = 0` ke saath, khaali window record karna pakadte hain.
- Arabon me quotas ke saath 10^9 ke loads `int` total pakadte hain.
- Aadhe total ke quota ke saath 0 aur 1 loads ke 2 · 10^5 din har start se `O(n^2)` walk pakadte hain.
- Saare dinon ke total se upar ke quotas, aur bina matching block ke logs, `-1` check karte hain.
- `S = 0` ke saath 2 · 10^5 zero dinon ka log sabse bada mumkin jawab, `n`, check karta hai.

Aam galtiyan:

- `s >= S` tak shrink karna, jo left sire ke zeros gira deta hai aur right sire ke zeros ikatthe nahi kar paata.
- Shrink loop ke baad ki jagah uske andar record karna.
- `l <= r` bhoolna aur `S = 0` par `-1` ki jagah 0 print karna.
- `best` ko 0 se shuru karna, jo run na hone par 0 print karta hai.
- `s` ya `S` ko 32-bit `int` me rakhna.
- `while` ki jagah `if` se shrink karna, jo sirf 1 din hatata hai jab kai din jaane chahiye (jaise Sample 1 ke din 7 par).

Is chapter ki related problems: `budget-longest-stretch` (budget tak ke total wali sabse lambi window: exact check ke bina wahi window), `shortest-stretch-reach-target` (target se kam se kam total wali sabse chhoti window, jahan valid rehte shrink karna sahi hai) aur `count-subarrays-sum-at-most` (wahi loop jo windows banata hai, un sabko ginna).

Interview follow-ups:

- **Agar loads negative ho sakte hon to?** Window toot jaati hai. Prefix sums use karo: har prefix sum jahan pehli baar aata hai wo index store karo, aur har `r` ke liye `prefix[r] - S` dhoondho. Ye `O(n)` time aur `O(n)` memory hai.
- **Agar sabse lamba ki jagah sabse chhota run chahiye to?** Wahi window rakho par left sire ke zeros shrink karke hatane ke baad hi record karo, ya `s >= S` tak shrink karo aur har removal se pehle record karo; ab zeros nuksaan karte hain, to hum unhe girate hain.
- **Agar sabse lamba nahi, runs ki ginti chahiye to?** Har `r` ke liye gino kitne starts theek `S` dete hain. Ye 2 windows ke saath `atMost(S) - atMost(S - 1)` hai, ya counting hash map ke saath prefix sums.
- **Agar ye bhi print karna ho ki run kahan shuru hota hai to?** Record karte waqt `best` ke saath `l` store karo. Ties par interviewer ke saath tay karo ki pehla run chahiye ya aakhri; sirf `>` par record karna pehla rakhta hai.
- **Agar log ek circle ho, yaani din `n` ke baad din 1 aaye to?** Window ko do baar likhe log par chalao, aur window ko kabhi `n` din se lamba mat hone do.

**Revision card:** window `[l, r]`; `a[r]` jodo; `while (s > S)` `a[l]` hatao; agar `s == S` aur `l <= r`, to `r - l + 1` record karo; `best` ko `-1` se shuru karo; 64-bit `s` aur `S`; `O(n)` kyunki har din ek baar aata hai aur ek baar jaata hai.

**Jab numbers non-negative hon aur diye gaye sum wala sabse lamba block chahiye, to sirf tab tak shrink karo jab tak window target se upar hai, taaki har free zero andar rahe.**
