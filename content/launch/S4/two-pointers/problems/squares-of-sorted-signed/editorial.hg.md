## Samasya

**`n` badlaav `a[1..n]` diye hain, chhote se bade tak sorted (kuch negative). Saare squares `a[i] · a[i]` non-decreasing order me print karo.**

```
Input:
7
-7 -3 -1 0 2 4 5

Output:
0 1 4 9 16 25 49
```

Input order me squares `49 9 1 0 4 16 25` hain. Sorted, wo `0 1 4 9 16 25 49` hain. Sabse chhote badlaav `-7` ka square sabse bada hai, aur beech ke badlaav `0` ka sabse chhota.

## Samasya samjho

Turant code par mat koodo. Input sorted hai, output sorted hona chahiye, aur beech me square karna hai. Sawaal ye hai ki square karna order ke saath kya karta hai.

**Non-negative** numbers ke liye square karna order rakhta hai: agar `0 ≤ x ≤ y` to `x · x ≤ y · y`. **Negative** numbers ke liye ye order palat deta hai: `-7 < -3`, par `49 > 9`. Dono sign wali sorted list isliye 2 sorted hisson ko jodkar bani hai:

- negative hissa, jiske squares left se right **ghatte** hain (`49, 9, 1`),
- non-negative hissa, jiske squares **badhte** hain (`0, 4, 16, 25`).

Squares neeche jaate hain, 0 ke paas sabse neeche pahunchte hain, aur phir upar jaate hain: ek ghaati. Hamara kaam ghaati ki values ko neeche se upar print karna hai.

Wo details jo output tay karti hain:

- **Ties rehte hain.** `-3` aur `3` dono 9 dete hain, aur 9 do baar print hota hai.
- **Square `10^18` ho sakta hai.** `10^9 · 10^9 = 10^18`, 32-bit `int` (lagbhag `2.1 · 10^9`) se bahut aage. Ye phir bhi signed 64-bit integer me fit hota hai, jiski limit lagbhag `9.2 · 10^18` hai.
- **Sab negative ya sab positive allowed hai.** Tab ghaati ki sirf 1 side hoti hai.

Hal ka dhaancha, hal jaanne se pehle:

```
read n and a (sorted) -> produce the squares in sorted order -> print them on 1 line
```

> **Note:** Code se pehle poochho ki tumhara operation diye gaye order ke saath kya karta hai. Square karna non-negative numbers ka order rakhta hai aur negative numbers ka order palat deta hai. Ye jaanna aadha hal hai.

### Input ke baare me sawaal

- Kitne badlaav? **1 se 10^5 tak.**
- Ek badlaav kitna bada? **-10^9 se 10^9 tak.**
- Kya list sorted hai? **Haan, non-decreasing.** Barabar values dohra sakti hain.
- Kya har badlaav negative ho sakta hai? **Haan.** Kya har badlaav 0 ho sakta hai? **Haan.**

### Output ke baare me sawaal

- Kitne numbers? **Theek `n`.**
- Sabse bada kitna bada? **`10^18` tak.** C++ aur C me `long long`, Java me `long`, aur JavaScript me `BigInt` use karo, kyunki saadhaaran numbers sirf `2^53`, lagbhag `9 · 10^15`, tak exact hain.
- Kya jawab unique hai? **Haan.** Diye gaye numbers ki sorted list unique hai.

Chhote sawaal, par har ek kuch tay karta hai: 64-bit type, JavaScript me BigInt, aur ye ki "sirf negative" aur "sirf positive" dono chalne chahiye.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `-7 -3 -1 0 2 4 5` → `0 1 4 9 16 25 49`.

**Kyun ye example?** Dono sign, ek 0, aur ghaati ki 2 sides ki lambai alag hai (3 negatives, 3 positives aur ek 0). Sabse bada square left sire par hai, doosra sabse bada right sire par, to jeetne wala side badalta hai.

**Example 2:** `-9 -6 -2 -1` → `1 4 36 81`.

**Kyun ye example?** Har badlaav negative hai, to squares bilkul ulte nikalte hain. Ghaati ki sirf left side hai, aur sabse neeche wala hissa list ke right sire par hai.

**Example 3:** `-1000000000 3 1000000000` → `9 1000000000000000000 1000000000000000000`.

**Kyun ye example?** Chhor wali values. Koi bhi 32-bit square yahan tootta hai. Isme 2 siron ke beech tie bhi hai, dono `10^18`.

Chalo Example 1 par index 0 se shuru karte hain aur sochte hain ki har square kahan jaata hai.

- `a[0] = -7`, square 49.
- `a[1] = -3`, square 9.
- `a[2] = -1`, square 1.
- `a[3] = 0`, square 0.
- `a[4] = 2`, square 4.
- `a[5] = 4`, square 16.
- `a[6] = 5`, square 25.

Squares left se padho: `49 9 1 0 4 16 25`. Wo girte hain, phir uthte hain. Sabse chhota, 0, index 3 par hai, kahin beech me. Sabse bada, 49, index 0 par hai, ek **sira**. Doosra sabse bada, 25, index 6 par hai, doosra **sira**.

Observations:

- **Sabse bada square hamesha 2 siron me se ek par hai.** 0 se sabse door number ya to sabse chhota (sabse negative) hai ya sabse bada (sabse positive), aur list sorted hai, to wo `a[0]` aur `a[n - 1]` hain.
- **Wo sira hatane ke baad, jo bacha uske liye bhi yahi sach hai.** Bachi list ab bhi sorted hai, to uska sabse bada square phir uske 2 siron me se ek par hai.
- **Sabse chhota square beech me chhupa hai,** 0 ke sabse paas wale badlaav par. Use dhoondhne ke liye search chahiye; sabse bade ke liye sirf 1 comparison.
- **To jawab peeche se banana aasan hai,** sabse bada pehle, aur aage se banana mushkil.

### Brute force

Sab ka square karo, phir sort karo.

```
for i = 0 to n - 1:
    b[i] = a[i] * a[i]
sort(b)
print b
```

Ye ghaati ke baare me bina soche sahi hai. Ye kitna slow hai? Square karna `n` kadam, sort lagbhag `n · log2(n)` comparisons. `n = 10^5` par ye lagbhag `10^5 · 17 = 1.7 · 10^6` hai, jo tez hai. To brute force yahan pass hota hai, aur ye hamara `brute.py` hai.

To aur kyun seekhein? 2 wajah. Pehli, sort ek tohfa nazarandaaz karta hai: input pehle se sorted hai, aur O(n) jaankari ke liye O(n log n) kadam barbaadi hai; interview me "kya O(n) me kar sakte ho?" agla sawaal hota hai. Doosri, jo idea hum use karne wale hain, **chhor wali value sire par hai, to use lo aur chhota karo**, is chapter ke mushkil problems me wapas aata hai, jaise `boats-of-two` aur `container-max-water`, jahan sirf sort karne se kuch hal nahi hota.

> **Note:** Square karke sort karna hamesha sahi hai. Jab input pehle se sorted ho, to us order ko dobara banane ki jagah use bachane ka raasta dhoondho.

### Optimal

Observation ko seedha use karo. Bina use hue hisse ke left sire par `l` aur right sire par `r` rakho, aur `k` rakho, jawab ki aakhri khaali jagah.

- `|a[l]|` aur `|a[r]|` compare karo.
- Jo bada hai, uska square bacha hua sabse bada square hai. Wo square `res[k]` me likho.
- Us sire ko andar le jao (`l++` ya `r--`) aur `k` ko ek jagah left le jao.
- Jab tak saari `n` jagahen na bharen, dohraao.

```
l = 0, r = n - 1
for k = n - 1 down to 0:
    if |a[l]| > |a[r]|:
        res[k] = a[l] * a[l]
        l = l + 1
    else:
        res[k] = a[r] * a[r]
        r = r - 1
print res
```

Chalo Example 1, `-7 -3 -1 0 2 4 5`, par chalte hain:

- `k = 6`: `|-7| = 7` banaam `|5| = 5`. Left jeeta: `res[6] = 49`, `l = 1`.
- `k = 5`: `|-3| = 3` banaam `|5| = 5`. Right jeeta: `res[5] = 25`, `r = 5`.
- `k = 4`: `|-3| = 3` banaam `|4| = 4`. Right jeeta: `res[4] = 16`, `r = 4`.
- `k = 3`: `|-3| = 3` banaam `|2| = 2`. Left jeeta: `res[3] = 9`, `l = 2`.
- `k = 2`: `|-1| = 1` banaam `|2| = 2`. Right jeeta: `res[2] = 4`, `r = 3`.
- `k = 1`: `|-1| = 1` banaam `|0| = 0`. Left jeeta: `res[1] = 1`, `l = 3`.
- `k = 0`: `l = r = 3`, `|0|` banaam `|0|`, tie, to right side leti hai: `res[0] = 0`.

Jawab `0 1 4 9 16 25 49` hai. Aakhri kadam dekho: jab `l = r`, comparison ke dono taraf wahi element hai, aur koi bhi branch use theek ek baar leti hai, kyunki loop theek `n` baar chalta hai.

Example 2, `-9 -6 -2 -1`, par har baar left sira jeetta hai: 81, 36, 4, 1 jagah 3, 2, 1, 0 me jaate hain. Sirf positives wali list par har baar right sira jeetta hai. Dono ek-tarfa ghaatiyan bina kisi special case ke chalti hain.

**Ye sahi kyun hai?** Har kadam par bina use hua hissa `a[l..r]` hai, ek sorted list. Uska sabse bada square uske sabse chhote ya sabse bade element ka hai, `a[l]` ya `a[r]`, kyunki beech ka koi bhi element unke beech hai aur isliye 0 se zyada door nahi. Loop theek wahi sabse bada square leta hai aur use aakhri khaali jagah me rakhta hai. To `res[n - 1]` ko sabse bada square milta hai, `res[n - 2]` ko baaki ka sabse bada, aur aage: `res` sorted ho jaata hai. Har element theek ek baar use hota hai, kyunki har kadam 1 element use karta hai aur 1 pointer ko uske paar le jaata hai, aur theek `n` kadam hain.

Ties ka kya, `|a[l]| = |a[r]|`? Dono squares same hain, to farak nahi padta ki pehle kaunsa jaaye; doosra agli left jagah me jaata hai. Hum right wala lete hain, par left lene se bhi same jawab print hota.

Usi jawab ko dekhne ka ek doosra O(n) tareeka hai, aur ye samjhata hai ki peeche se bharna kyun chalta hai. List ko pehle non-negative badlaav par todo. Right hisse ke squares pehle se upar ki taraf sorted hain. Left hisse ke squares, right se left padhne par, wo bhi upar ki taraf sorted hain. To jawab 2 sorted lists ka **merge** hai, bilkul `merge-chat-logs` me 2 sorted queues merge karne jaisa. Chhote sire se merge karne ke liye pehle tod ki jagah dhoondhni padti hai, 0 ke sabse paas wala badlaav, jiske liye scan ya binary search chahiye, aur phir 2 pointers **bahar** ki taraf chalaane padte hain. Hamara peeche se bharna wahi merge hai jo bade sire se hota hai: 2 hisson ke bade sire input ke 2 sire hain, to koi search nahi chahiye aur pointers **andar** ki taraf chalte hain. Dono O(n) hain; peeche se bharna chhota hai aur 1 hi sign wali list ke liye koi special case nahi.

Ab lalchaane wale galat raaste.

Pehla hai bhool jaana ki square karna order todta hai. "Input sorted hai, to square karke print kar deta hoon." Positives ki list par ye chal bhi jaata hai. **Lekin ye galat jawab deta hai!** Example 1 par ye `49 9 1 0 4 16 25` print karta hai. Seekh wahi hai jo shuru me thi: negative numbers square hone par order palat dete hain.

Doosra hai jawab aage se bharna. Jawab index 0 se likhna natural lagta hai, to log har baar 2 sire wale squares me se **chhota** lete hain:

```
for k = 0 to n - 1:
    if |a[l]| < |a[r]|: res[k] = a[l]², l++
    else: res[k] = a[r]², r--
```

Example 1 par pehla kadam 49 aur 25 compare karta hai aur 25 `res[0]` me likhta hai. Par sabse chhota square 0 hai, beech me. Sire ghaati ki **sabse badi** values rakhte hain, sabse chhoti nahi, to "chhota sira" sabse chhota square nahi hai. Aage se bharna sirf tab chalta hai jab list me 1 hi sign ho. Seekh: siron par two pointers hamesha bache hue ka ek chhor hi chun sakte hain, aur yahan siron par chhor maximum hai. Isliye hum peeche se bharte hain.

Teesra type hai. Java me `int a[]` aur `int res[]` chhoti values wale examples par theek dikhte hain. `46341 · 46341 = 2147488281`, jo `2^31 - 1 = 2147483647` se upar hai, aur Java chupchaap use negative number par ghuma deta hai. C++ me wahi overflow undefined behaviour hai. Badlaav 64-bit (`long` / `long long`) me padho taaki multiplication khud 64 bits me ho. Baad me `int` product ko `long` me store karna der hai: product pehle hi ghoom chuka.

> **Note:** Overflow-safe product ke liye **operands** `*` se pehle 64-bit hone chahiye. `int a` ke saath `long x = a * a;` pehle overflow hota hai aur baad me chauda hota hai.

**C++: `long long` values aur comparison ke liye `llabs`.**

```cpp
vector<long long> a(n);
for (auto& x : a) cin >> x;
vector<long long> res(n);
int l = 0, r = n - 1;
for (int k = n - 1; k >= 0; k--) {
    if (llabs(a[l]) > llabs(a[r])) { res[k] = a[l] * a[l]; l++; }
    else { res[k] = a[r] * a[r]; r--; }
}
```

`llabs` `abs` ka `long long` version hai, aur ye 64-bit ka chunaav saaf dikhata hai. C me, jahan overloads nahi hote, saada `abs` hamesha `int` version hai aur `long long` value ko kaat deta hai. Jawab 1 string banakar print karo, ya `endl` ki jagah `'\n'` se, taaki 10^5 numbers 10^5 baar flush na hon.

**Java: `long[]` aur `Math.abs`.**

```java
long[] a = new long[n];
for (int i = 0; i < n; i++) a[i] = in.nextLong();
long[] res = new long[n];
int l = 0, r = n - 1;
for (int k = n - 1; k >= 0; k--) {
    if (Math.abs(a[l]) > Math.abs(a[r])) { res[k] = a[l] * a[l]; l++; }
    else { res[k] = a[r] * a[r]; r--; }
}
```

`Math.abs` ka `long` version hai, jo chuna jaata hai kyunki `a[l]` `long` hai. Output `StringBuilder` me banao.

## Code likho

Agar walk-through saaf hai, to code chhota hai. Pehle sanity checks:

- Kya har square 64-bit values se nikla hai?
- Kya loop peeche se bharta hai, `k` `n - 1` se 0 tak?
- Kya comparison absolute values use karta hai, raw values nahi?
- Kya har branch sirf apna pointer hilati hai?
- Kya loop theek `n` baar chalta hai, taaki aakhri element (jahan `l = r`) ek baar use ho?
- Kya sab-negative aur sab-positive lists bina special case ke chalti hain?

[[code-tabs]]

Saare 5 programs wahi peeche se bharne wala loop chalaate hain. C, C++ aur Java values aur squares 64 bits me rakhte hain. JavaScript absolute values ko saadhaaran numbers ki tarah compare karta hai, jo `10^9` tak exact hai, aur har square `BigInt` ki tarah nikaalta hai, kyunki `10^18` `2^53` se aage hai. Python ke integers ki koi limit nahi.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur jawab ko peeche se bharte dekhte hain.

[[visual:swing-fill-dry-run]]

Sire baari-baari jeette hain: pehle `-7`, phir right par `5` aur `4`, phir left par `-3`, phir `2`, phir `-1`, aur aakhri jagah ko beech ka `0` milta hai.

**Time complexity:** O(n). Loop theek `n` baar chalta hai, aur har kadam 1 comparison, 1 multiplication aur 1 pointer move hai. Brute force ko sort ke liye O(n log n) chahiye.

**Space complexity:** jawab ke array ke liye O(n), jo waise bhi print karna hai. Jawab ke alawa O(1).

Dilchasp observations:

- **Sorted signed list ke squares ek ghaati banaate hain.** Dono siron par oonche, 0 ke paas neeche.
- **Ghaati ke sire maximum rakhte hain.** To siron par two pointers jawab sabse bade se neeche ki taraf banaate hain.
- **Bharne ki disha maayne rakhti hai.** Peeche se bharna "sabse bada pehle" se mel khaata hai; aage se bharne ko minimum chahiye, jo sire par nahi.
- **Ties ko niyam nahi chahiye.** Barabar squares same value hain; koi bhi pehle ja sakta hai.
- **`l = r` ek normal kadam hai.** Aakhri element ek baar liya jaata hai, jo bhi branch chale.

Humne kaise test kiya:

- Brute force, square aur sort, ne har chhota test check kiya.
- Dono sign wali koi bhi list bina sort ke squares print karna pakadti hai.
- Dono sign wali lists, aur kuch values ki bahut copies, aage se chhote sire ke saath bharna pakadti hain.
- `±10^9` ke paas values wali lists, aur edge case `46341`, Java me 32-bit squares pakadti hain.
- Sab negative, sab positive, sab 0, ya mirrored (`x` aur `-x`) lists ek-tarfa ghaatiyan aur ties check karti hain.
- `10^5` values ki lists speed aur output banana check karti hain.

Aam galtiyan:

- Squares ko input order me print karna.
- Aage se chhote sire ke saath bharna.
- 32 bits me square karna, ya `int`s multiply karke `long` me store karna.
- C me `long long` par `llabs` ki jagah `int` version `abs` use karna.
- JavaScript me `9 · 10^15` se upar saadhaaran numbers multiply karna.

Is chapter ke jude problems: `boats-of-two` (sort karo, phir 2 siron se sabse bhaari ko sabse halke ke saath jodo), `container-max-water` (chhoti deewar wala sira andar jaata hai), aur `reverse-vowels-only` (siron se two pointers jo chunne ki jagah swap karte hain).

Interview ke agle sawaal:

- **Agar squares non-increasing order me print karne hon?** Usi niyam se aage se bharo: bada sire wala square `res[0]` me, phir `res[1]`, aur aage.
- **Agar operation square ki jagah `|a[i]|` ho?** Wahi ghaati, wahi loop. Koi bhi function jo 0 se doori ke saath badhta hai chalta hai.
- **Agar operation `a[i]^3` ho?** Cubes sign rakhte hain, to sorted list ke cubes pehle se sorted hain. Pointers nahi chahiye.
- **Agar extra jawab array ke bina karna ho?** Ye mushkil hai: usi jagah squares ke liye 2 sorted hisson ka usi jagah merge chahiye. O(n) extra space ke saath ye saral hai; O(1) extra space me in-place merge chahiye, jo slow ya bahut complex hai.
- **Agar sirf k sabse chhote squares chahiye?** 0 ke sabse paas wala badlaav dhoondho (binary search), phir wahan se 2 pointers bahar ki taraf chalao, merge ki tarah, `k` kadam.

**Revision card:** `l = 0`, `r = n - 1`, `k` `n - 1` se 0 tak: agar `|a[l]| > |a[r]|`, `res[k] = a[l]²`, `l++`; warna `res[k] = a[r]²`, `r--`. Peeche se bharo. 64-bit squares. O(n).

**Jab chhor wali values sorted list ke 2 siron par baithi hon, to two pointers har kadam par bacha hua sabse bada le sakte hain: jawab peeche se banao, aur siron ko andar ki taraf daudne do.**
