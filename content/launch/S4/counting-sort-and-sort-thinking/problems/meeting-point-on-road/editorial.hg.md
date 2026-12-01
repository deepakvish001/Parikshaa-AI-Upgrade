## Samasya

**Ek seedhi gali par `n` positions di hain. Aisa meeting spot `p` chuno jo total walk `|x[1] - p| + ... + |x[n] - p|` ko jitna ho sake chhota kare. Wo total aur use paane wala sabse chhota spot print karo.**

```
Input:
5
9 2 14 5 3

Output:
18 5
```

Sort karne par riders `2 3 5 9 14` par khade hain. Agar wo 5 par milte hain, to walks `3 + 2 + 0 + 4 + 9 = 18` hain. 6 par milne se `4 + 3 + 1 + 3 + 8 = 19` milta hai, aur 4 par milne se `2 + 1 + 1 + 5 + 10 = 19`. Beech wale rider ka spot, 5, sabse accha hai.

## Samasya samjho

Turant code par mat koodo. "Meeting point" sunte hi hamari pehli soch aksar "centre" hoti hai, aur us shabd me do alag ideas chhupe hain: average aur beech wala. Chalo pakka karte hain ki is problem ko kaunsa chahiye.

Hum **ek whole-number spot `p`** chunte hain. Har rider seedha usi tak chalta hai. Cost **doori ka jod** hai, sabse badi doori nahi aur doori ke squares bhi nahi. Hame chahiye:

1. **sabse chhota mumkin total**, aur
2. jo spots use dete hain unme se **sabse chhota spot**.

Ab wo details jo output tay karti hain:

- **Positions negative ho sakti hain** (clock tower ke pashchim me), zero, ya positive.
- **Kai riders ek position share kar sakte hain.** Wo alag gine jaate hain: -6 par 2 riders 1 rider se dugna chalte hain.
- **Statement me spot ka kisi rider ki position hona zaroori nahi.** Koi bhi whole number allowed hai. Hum dekhenge ki rider ki position waise bhi hamesha best spots me hoti hai.
- **Tie sabse chhote spot ko jaata hai.** Even riders ke saath spots ki poori range barabar acchi ho sakti hai, jaise Sample 2 dikhata hai.
- **Hum 2 numbers print karte hain:** total, phir spot.

Hal ka dhaancha, hal jaanne se pehle:

```
read n and the positions -> find the best spot p -> add up |x[i] - p| -> print total and p
```

> **Note:** "Centre" ka matlab saaf nahi. Doori ke jod ke liye jawab **median** hai. Doori ke squares ke jod ke liye **mean** hai. Sabse badi doori ke liye **dono siron ka midpoint** hai. Formula chunne se pehle poochho ki kaunsi cost matlab hai.

### Input ke baare me sawaal

- Kitne riders? **1 se 2 · 10^5 tak.**
- Position kitni badi? **-10^9 se 10^9 tak.**
- Kya positions sorted hain? **Nahi.**
- Kya positions dohra sakti hain? **Haan.**

### Output ke baare me sawaal

- Total kitna bada ho sakta hai? **`2 · 10^5 · 2 · 10^9 = 4 · 10^14` tak.** Iske liye **64 bits** chahiye: C++ me `long long`, Java me `long`. ±10^9 par 4 riders bhi 4 · 10^9 banate hain, jo `int` se zyada hai.
- Kya spot negative ho sakta hai? **Haan**, jaise Sample 3 me.
- Kya output unique hai? **Haan**, sabse-chhota-spot niyam use tay karta hai.

Chhote sawaal, par har ek code badalta hai: 64-bit total, tie ka niyam, aur ye baat ki positions unsorted hain.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** positions `9 2 14 5 3` → `18 5`.

**Kyun ye example?** Isme odd riders hain aur ek door ka rider 14 par hai. Average `33 / 5 = 6.6` hai, par best spot 5 hai. Ye turant "average" ko "beech wale" se alag kar deta hai.

**Example 2:** positions `10 1 7 4` → `12 4`.

**Kyun ye example?** Isme even riders hain. 4 se 7 tak har spot total 12 deta hai, to tie ka niyam maayne rakhta hai: hum 4 print karte hain, 2 beech wale riders me chhota.

**Example 3:** positions `-6 8 -6` → `14 -6`.

**Kyun ye example?** Isme negative positions aur ek dohraav hai. Best spot wahan hai jahan 2 riders pehle se khade hain, to sirf 1 rider chalta hai.

Chalo Example 1 ko index 0 se haath se chalaate hain. Pehle sort:

```
index:  0  1  2  3  4
x:      2  3  5  9 14
```

Ab socho tum kisi spot par khade ho aur 1 metre purab chalte ho. **Tumhare pashchim ya tumhare spot par** khada har rider ab 1 metre zyada chalta hai. **Tumhare purab** ka har rider 1 metre kam chalta hai. To total itna badalta hai:

```
change = (riders at or west of p) - (riders east of p)
```

Chalo Example 1 me kadam badhaate hain:

- `p = 2` par: 1 rider par ya pashchim, 4 purab. Purab chalne se total `1 - 4 = -3` badalta hai. Accha, chalte raho.
- `p = 3` par: 2 par ya pashchim, 3 purab. Badlaav `2 - 3 = -1`. Abhi bhi accha.
- `p = 4` par: 2 par ya pashchim (2 aur 3), 3 purab. Badlaav `-1`. Chalte raho.
- `p = 5` par: 3 par ya pashchim, 2 purab. Badlaav `3 - 2 = +1`. Ab purab chalna ise **bura** banata hai.

To total 5 tak girta hai aur 5 ke baad badhta hai. Best spot 5 hai, index 2 wala rider, 5 riders ka beech.

Observations:

- **Jab tak purab me pashchim se zyada riders hain, total girta hai, aur jab pashchim me zyada ho jaate hain to badhta hai.** Mod ka point beech wala rider hai: **median**.
- **Door ke riders spot ko nahi kheenchte.** 14 wale rider ko 1000 par le jaane se total badalta hai, par best spot nahi, kyunki sirf har taraf ke riders ki ginti maayne rakhti hai.
- **Even `n` par total 2 beech wale riders ke beech sapaat hai.** Example 2 me 4 aur 7 ke beech har taraf 2 riders hain, to har kadam total ko `2 - 2 = 0` se badalta hai.
- **Beech me kaun hai ye jaanne ke liye riders kram me chahiye.** Wahi sort hai.

### Brute force

Har rider ki position ko spot maan kar aazmao, saari walks jodo, aur best rakho.

```
best = none
for each distinct position p:
    total = sum of |x[i] - p| over all i
    if best is none or total < best.total: best = (total, p)
print best.total, best.p
```

Sirf riders ki positions kyun? 2 padosi riders ke beech total har kadam par same amount se badalta hai, to wahan ye ek seedhi line hai. Seedhi line apne kisi ek sire par sabse chhoti hoti hai, jo riders ki positions hain. Saare riders ke bahar total sirf badhta hai. To best total, aur use paane wala sabse chhota spot bhi, kisi rider par hai. Agar hum positions ko chhote se bade chalein aur sirf strictly chhote total par badlein, to tie par chhota spot rehta hai.

Kitna dheema hai? `n` spots, har ek me `n` jod: `n^2` kadam. `n = 2 · 10^5` ke liye ye `4 · 10^10` hai, bahut dheema. Chhote tests par ye hamara checker hai, `brute.py`.

### Optimal

Kadam wala tark seedha jawab bata deta hai: **positions sort karo aur beech wali lo.**

Kaunsi beech wali? 0-based indices ke saath:

- **Odd `n`:** 1 beech wala rider hai, index `(n - 1) / 2` par. `n = 5` ke liye ye index 2 hai.
- **Even `n`:** 2 beech wale riders hain, indices `n / 2 - 1` aur `n / 2` par. Unke beech ka har spot barabar accha hai. Sabse chhota **neeche wala** hai, index `n / 2 - 1` par, jo integer division me `(n - 1) / 2` ke barabar hai. `n = 4` ke liye `(4 - 1) / 2 = 1`.

To ek formula dono cases sambhaalta hai: sort ke baad **`p = x[(n - 1) / 2]`**. Ise **lower median** kehte hain.

Kya even `n` par `p` sach me sabse chhota best spot hai? `x[n / 2 - 1]` se neeche ke kisi bhi spot ke par ya pashchim me zyada se zyada `n / 2 - 1` riders hain aur purab me kam se kam `n / 2 + 1`, to purab chalna abhi bhi total ghatata hai. To koi chhota spot best nahi ho sakta. Aur `x[n / 2 - 1]` se `x[n / 2]` tak total sapaat hai, to `x[n / 2 - 1]` best hai. Sahi.

Phir ek pass walks jodta hai:

```
sort x
p = x[(n - 1) / 2]
total = 0
for each v in x: total += |v - p|
print total, p
```

Chalo Example 2 chalaate hain. Sorted: `1 4 7 10`, `n = 4`, to `p = x[1] = 4`. Walks: `3 + 0 + 3 + 6 = 12`. `12 4` print karo. Doosra beech wala rider check karo: 7 par walks `6 + 3 + 0 + 3 = 12` hain, same total, par 7 bada hai, to 4 sahi hai.

Example 3: sorted `-6 -6 8`, `p = x[1] = -6`. Walks: `0 + 0 + 14 = 14`. `14 -6` print karo.

Sapaat hissa apni aankhon se dekhne ke liye, ye rahe Example 2 ke total har spot par 1 se 10 tak:

```
p:      1   2   3   4   5   6   7   8   9  10
total: 18  16  14  12  12  12  12  14  16  18
```

Ye 4 tak har kadam 2 se girta hai, 4 se 7 tak 12 par rehta hai, aur 7 ke baad har kadam 2 se badhta hai. Sapaat hisse ka pehla spot 4 hai, neeche wala beech ka rider.

Median kyun jeet ta hai ye dekhne ka ek doosra tareeka hai, aur ye is chapter ka pehle wala pairing idea use karta hai: sabse pashchim wale rider ko sabse purab wale se jodo, doosre sabse pashchim wale ko doosre sabse purab wale se, aur aise hi. Positions `a ≤ b` wale ek pair ke liye, unke beech ka koi bhi spot 2 riders ko total theek `b - a` chalwaata hai, aur bahar ka koi bhi spot zyada. To total kabhi bhi saare pairs ke `b - a` ke jod se kam nahi ho sakta. Jo spot **har** pair ke andar ho wo is seema tak pahunchta hai. Pairs ek doosre ke andar hain, sabse andar wala pair 2 beech wale riders hain (ya odd `n` par akela beech wala rider, jo 0 chalta hai), to 2 beech wale riders ke beech ka har spot saare pairs ke andar hai. Isse wahi jawab milta hai, aur total bhi seedha mil jaata hai: `x[n - 1] - x[0] + x[n - 2] - x[1] + ...`.

**Ye sahi kyun hai?** Total theek un spots par sabse chhota hai jahan kisi bhi disha me kadam badhaane se faayda nahi: kam se kam aadhe riders spot par ya uske pashchim me hain, aur kam se kam aadhe spot par ya uske purab me. Sorted beech wala rider ye shart poori karta hai, aur neeche wala beech ka rider sabse chhota spot hai jo aisa karta hai.

Ab lalchaane wale galat mod.

Pehla galat mod hai **average**. "Beech me milo" "average position par milo" jaisa lagta hai, aur average bina sort ke nikal jaata hai. Example 1 par average 6.6 hai, neeche round karke 6, aur 6 par total 19 hai. **Par ye galat jawab deta hai!** Best 5 par 18 hai. Average doori ke **squares** ka jod kam karta hai: wahan door ka rider zor se kheenchta hai, kyunki 9 ki doori 81 ki padti hai. Saadi doori ke saath door ka rider sirf utna padta hai jitna wo chalta hai, aur spot ko har taraf ke riders ki **ginti** follow karni chahiye, unke size nahi. Seekh: formula ko cost se milao.

Doosra galat mod hai **upar wala median** `x[n / 2]`. Odd `n` par ye `x[(n - 1) / 2]` jaisa hi hai. Even `n` par ye upar wala beech ka rider hai. Isse milne wala total abhi bhi sabse chhota hai, jo bug ko pakadna mushkil banata hai. Par statement sabse chhota spot maangta hai, to Example 2 `12 4` ki jagah `12 7` print karta hai. Jab problem me tie ka niyam ho, to check karo ki tumhara formula barabar jawabon me se kaunsa chunta hai.

Teesra galat mod hai **sort chhodna**. Input jaisa aaya waise ka `x[(n - 1) / 2]` bas koi rider hai. `10 1 9 2 5` par ye 9 chunta hai, jabki asli beech wala rider 5 hai.

Chautha hai **overflow**. Positions `int` me aati hain, par total nahi: ±10^9 par 4 riders hi 4 · 10^9 chalte hain. Java me `int` total chupchaap wrap ho jaata hai.

**C++: sort, lower median lo, `long long` me jodo.**

```cpp
vector<long long> x(n);
for (auto& v : x) cin >> v;
sort(x.begin(), x.end());
long long p = x[(n - 1) / 2];
long long total = 0;
for (long long v : x) total += llabs(v - p);
cout << total << " " << p << "\n";
```

`llabs` `abs` ka `long long` version hai. `long long` values ke saath C++ me `<cstdlib>` ka `abs` bhi sahi overload hota, par `llabs` type ko saaf dikhata hai.

**Java: wahi `long[]` ke saath.**

```java
long[] x = new long[n];
for (int i = 0; i < n; i++) x[i] = in.nextLong();
Arrays.sort(x);
long p = x[(n - 1) / 2];
long total = 0;
for (long v : x) total += Math.abs(v - p);
System.out.println(total + " " + p);
```

`v - p` `2 · 10^9` jitna bada ho sakta hai, jo `int` me bhi nahi aata, to values khud `long[]` me rakhi gayi hain.

## Code likho

Agar median wala tark saaf hai, to code chhota hai. Pehle sanity checks:

- Kya beech wala chunne se pehle sort karte hain?
- Kya index `(n - 1) / 2` hai, neeche wala beech, `n / 2` nahi?
- Kya total 64-bit hai, aur kya `v - p` 64 bits me nikalta hai?
- `n = 1` par kya ye `0` aur akeli position print karta hai?
- Kya output pehle total hai, phir spot?

[[code-tabs]]

Saare 5 programs sort karte hain, lower median lete hain aur 1 pass me dooriyan jodte hain. C++, Java aur C 64-bit integers use karte hain. JavaScript `Float64Array` sort karta hai (saadhe array ka `sort()` numbers ko text ki tarah compare karta, to `10` `9` se pehle aata), aur `4 · 10^14` tak ke total JavaScript number me exact hain.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur walks ko judte dekhte hain.

[[visual:huddle-median-dry-run]]

Sort ke baad index 2 wala beech ka rider 5 par khada hai. Walks 3, 2, 0, 4 aur 9 hain, aur total 18 par khatam hota hai.

**Time complexity:** sort ke liye O(n log n), plus jod ke liye O(n). `n = 2 · 10^5` ke liye ye lagbhag `3.6 · 10^6` comparisons hain, brute force ke `4 · 10^10` kadmon ke muqable.

**Space complexity:** positions ke liye O(n).

Kya poora sort chhod sakte hain? Haan: hame sirf index `(n - 1) / 2` wala element chahiye, aur C++ me `nth_element` (quickselect) use average O(n) me dhoondh leta hai. Jod ko sorted kram nahi chahiye. Ye accha follow-up hai, aur quickselect ka course me aage apna chapter hai.

Dilchasp observations:

- **Dooriyon ka jod median se sabse chhota hota hai.** Har purab ka kadam total ko "pashchim ke riders" minus "purab ke riders" se badalta hai.
- **Sirf ginti maayne rakhti hai, dooriyan nahi.** Door ke rider ko aur door le jaana total badalta hai par best spot kabhi nahi.
- **Even ginti par minimum ek sapaat hissa hai** 2 beech wali values ke beech, to tie ka niyam ek sira chunta hai.
- **Mean ek alag sawaal ka jawab hai**: doori ke squares ka jod.

Humne kaise test kiya:

- Brute force, jo har rider ki position aazmata hai, ne har chhota test check kiya.
- Even `n` aur 2 beech wale riders ke beech bade gap wale tests upar wala median pakadte hain.
- Ek taraf kuch door ke riders wale tests average pakadte hain.
- Jin unsorted tests me input ka beech asli beech nahi, wo gaayab sort pakadte hain.
- ±10^9 par riders wale tests `2^31 - 1` se bahut upar ke total banate hain, jo `int` total pakadta hai.
- `n = 2 · 10^5`, dohraav aur negative positions wale tests speed aur sign ki sambhaal check karte hain.

Aam galtiyan:

- Median ki jagah average use karna.
- `x[n / 2]` use karke bada tie spot print karna.
- Unsorted input ka beech lena.
- Total ko `int` me rakhna.
- JavaScript array ko numeric compare ke bina sort karna.
- Bhool jaana ki spot negative ho sakta hai, jaise aise parser se positions padhna jo sirf digits leta hai.

Is chapter ke related problems: `widest-gap-between-posts` (sorted kram me padosi), `equal-weight-cart-pairs` (sorted kram ke do sire), aur `gaps-in-ticket-series` (sorted list par chalna).

Interview follow-ups:

- **Agar har position par kuch log hon, ek weight?** Tab jawab **weighted median** hai: pehli position jahan logon ki chalti ginti saare logon ke aadhe tak pahunche.
- **Agar riders grid par rahein aur city blocks me chalein?** x aur y dooriyan alag alag judti hain, to x values ka median aur y values ka median alag alag lo.
- **Agar meeting spot kuch fixed stalls me se hi ho?** Stalls bhi sort karo; total median ke sabse paas wale stall par sabse chhota hai (uske aas paas ke 2 stalls me se ek).
- **Kya median O(n) me dhoondh sakte ho?** Haan, quickselect (`nth_element`) se, average me.

**Revision card:** sort; `p = x[(n - 1) / 2]` (lower median, sabse chhota best spot); total = 64-bit me `|x[i] - p|` ka jod; O(n log n), ya quickselect ke saath O(n).

**Sabse chhoti total doori ke liye har taraf ke logon ki ginti follow karo, unki dooriyan nahi: sort karo aur beech me milo.**
