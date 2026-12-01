## Samasya

**Tumhe −10^9 se 10^9 ke beech `n` poore numbers diye gaye hain. Do alag positions i < j par sabse bada product a_i · a_j print karo.**

```
Input:
7
4 -9 7 -6 1 5 -11

Output:
99
```

Do sabse bade numbers 7 aur 5 hain, aur 7 · 5 = 35. Par do sabse chhote, −11 aur −9, (−11) · (−9) = 99 dete hain, jo bada hai. Minus guna minus plus hota hai.

## Samasya samjho

Turant hal par mat koodo. Pehle statement dheere padho aur sawaal poochho; isse chhoti galti ka mauka kam hota hai.

> **Note:** Is samasya me do alag khatre hain. `n` ka size batata hai ki kitni speed chahiye. Values ka size batata hai ki kaunsa type chahiye. Ek bhi line likhne se pehle dono jaancho.

Statement ko tod kar dekho:

- **Do alag positions.** i < j. Number ko khud se guna nahi karte, jab tak wo do baar na aaye.
- **Values negative ho sakti hain.** Isliye sabse bada product hamesha sabse badi values se nahi banta.
- **Sabse bada product.** Ye positive, zero, ya negative bhi ho sakta hai.
- **i < j ya i ≠ j se yahan farak nahi padta.** a_i · a_j = a_j · a_i, to dono tarah har pair ek baar ginta hai.

Hal pata nahi, par dhaancha pata hai:

```
best_product(a) -> max over i < j of a[i] * a[j]
```

### Input ke sawaal

- `n` kitna bada hai? **2 · 10^5 tak**, aur kam se kam 2.
- Values kitni badi hain? **−10^9 se 10^9.** Har ek 32-bit `int` me aati hai.
- Kya values repeat ho sakti hain? **Haan.** Tab ek value do baar use ho sakti hai, har position se ek baar.
- Kya value 0 ho sakti hai? **Haan.**

### Output ke sawaal

- Sabse bada jawab kya? **10^18**: 10^9 · 10^9, ya (−10^9) · (−10^9).
- Sabse chhota jawab kya? **−10^18**, jab n = 2 aur do values −10^9 aur 10^9 hon. Koi aur pair nahi, to wahi negative product jawab hai.
- Kya 10^18 `int` me aata hai? **Nahi.** `int` lagbhag 2.1 · 10^9 par ruk jaata hai. Ye 64-bit `long long` / `long` me aata hai, jiski sabse badi value lagbhag 9.2 · 10^18 hai.
- JavaScript me plain number sirf 2^53 tak exact hai, lagbhag 9 · 10^15. Product ko `BigInt` chahiye.

Ab constraints ko speed limit me badlo, jaise lesson ne kiya tha.

| Idea | Steps at n = 2 · 10^5 | Time at 10^8 per second |
|---|---|---|
| every pair, O(n²) | about 2 · 10^10 | about 200 seconds |
| sort, O(n log n) | about 3.6 · 10^6 | about 36 ms |
| one pass, O(n) | 2 · 10^5 | about 2 ms |

Lesson ki table kehti hai ki n 10^5 se 10^6 tak ho to O(n log n) ya behtar chahiye. Hum O(n log n) aur O(n) dono tareeke dhoondhenge.

## Hal tak pahuncho

Chalo kuch examples haath se karte hain.

**Example 1:** `4 -9 7 -6 1 5 -11` → 99.

**Kyun ye example?** Ye sample hai. Do sabse bade 35 dete hain, par do sabse chhote 99. Jo hal sirf sabse badi values dekhta hai wo 35 print karta hai.

**Example 2:** `-10 -9 1 2` → 90.

**Kyun ye example?** Ye sabse chhoti list hai jo wahi jaal saaf dikhati hai: 2 · 1 = 2, par (−10) · (−9) = 90.

**Example 3:** `-1 -2 -3` → 6.

**Kyun ye example?** Har value negative hai. Do sabse badi −1 aur −2 hain, product 2. Do sabse chhoti −3 aur −2 hain, product 6. Ye us hal ko bhi todta hai jo "ab tak ki sabse badi value" ko 0 se shuru karta hai: yahan koi value itni badi nahi, to wo kabhi badalti nahi.

**Example 4:** `-5 3` → −15.

**Kyun ye example?** n = 2, to sirf ek pair hai, aur uska product negative hai. Aage hum dekhenge ki negative jawab ka yahi ek tareeka hai.

**Example 5:** `1000000000 -3 999999999` → 999999999000000000.

**Kyun ye example?** Product lagbhag 10^18 hai. 32-bit arithmetic me ye ghoom jaata hai aur ek bekaar number print karta hai, yahan 1808348672. Ye product ka type jaanchta hai, sirf values ka nahi. 32-bit product asli jawab ke sirf aakhri 32 binary digits rakhta hai, isliye print hue number ka asli number se koi dikhta rishta nahi hota.

**Example 6:** `-5 0 5` → 0.

**Kyun ye example?** Do sabse bade 0 · 5 = 0 dete hain, aur do sabse chhote (−5) · 0 = 0. Pair (−5, 5) −25 deta hai. Zero hi sabse achha hai, aur dono candidates use dhoondh lete hain.

Observations:

- Sabse bada product **do bade positives** ya **do bade negatives** (size me bade) se aata hai.
- "Bade negatives" matlab **sabse chhoti** values: −11, −9 se chhota hai, aur dono baaki sab se chhote hain.
- To sirf 4 values matter karti hain: do sabse badi aur do sabse chhoti.

### Brute force

Har pair try karo:

```
best = a[0] * a[1]
for i from 0 to n - 1:
    for j from i + 1 to n - 1:
        best = max(best, a[i] * a[j])
print best
```

Ye sahi hai: har pair ek baar jaancha jaata hai, aur `best` ko asli product se shuru karne ka matlab koi andaaze wali value nahi. Iske kadam gino: n(n − 1) / 2, n = 2 · 10^5 par lagbhag 2 · 10^10. Har second 10^8 kadam ke hisaab se ye lagbhag 200 seconds hai.

> **Note:** Brute force me bhi product ko 64 bit chahiye. C++ me `int` values ke saath `a[i] * a[j]` ek `int` product hai, aur `best` tak pahunchne se pehle ghoom jaata hai. `1LL * a[i] * a[j]` likho, ya values `long long` me rakho. Java me `(long) a[i] * a[j]` lo, ya `long[]`.

### Better: pehle sort karo

List sort karo. Do sabse badi values ab aakhri do hain, aur do sabse chhoti pehli do. Jawab 2 products me se bada hai:

```
sort a
print max(a[n-1] * a[n-2], a[0] * a[1])
```

Example 1 sort karke: −11 −9 −6 1 4 5 7. Candidates 7 · 5 = 35 aur (−11) · (−9) = 99 hain. Jawab 99. Iski keemat O(n log n) hai, lagbhag 3.6 · 10^6 kadam, jo time limit ke liye theek hai.

Yahi 2 lines baaki examples bhi sambhalti hain. Example 2 sort karke −10 −9 1 2 hai: candidates 2 · 1 = 2 aur (−10) · (−9) = 90, to 90. Example 3 sort karke −3 −2 −1 hai: candidates (−1) · (−2) = 2 aur (−3) · (−2) = 6, to 6. Example 4 me n = 2 hai, to dono candidates wahi pair hain: (−5) · 3 = −15.

### Optimal

Hume poori list sorted nahi chahiye. Hume sirf 4 values chahiye: do sabse badi aur do sabse chhoti. Inhe list ek baar padhte hue rakh sakte hain.

`hi1 ≥ hi2` rakho, ab tak ki do sabse badi values, aur `lo1 ≤ lo2`, do sabse chhoti. Inhe pehli 2 values se shuru karo. Phir har nayi value x ke liye:

- Agar x > hi1, purana `hi1` `hi2` ban jaata hai, aur x `hi1` ban jaata hai.
- Warna, agar x > hi2, x `hi2` ban jaata hai.
- Agar x < lo1, purana `lo1` `lo2` ban jaata hai, aur x `lo1` ban jaata hai.
- Warna, agar x < lo2, x `lo2` ban jaata hai.

Aakhir me jawab max(hi1 · hi2, lo1 · lo2) hai.

```
hi1, hi2 = max(a[0], a[1]), min(a[0], a[1])
lo1, lo2 = hi2, hi1
for each x in a[2..]:
    if x > hi1: hi2 = hi1; hi1 = x
    else if x > hi2: hi2 = x
    if x < lo1: lo2 = lo1; lo1 = x
    else if x < lo2: lo2 = x
print max(hi1 * hi2, lo1 * lo2)
```

Chalo Example 1, `4 -9 7 -6 1 5 -11`, par chalte hain.

- 4 aur −9 se shuru: hi1 = 4, hi2 = −9, lo1 = −9, lo2 = 4.
- x = 7: hi1 se bada, to hi1 = 7, hi2 = 4. Chhota nahi.
- x = −6: hi2 (4) ke liye kaafi bada nahi. lo2 (4) se chhota par lo1 (−9) se nahi, to lo2 = −6.
- x = 1: kuch nahi badalta. 1 < 4 aur 1 > −6.
- x = 5: hi2 (4) se bada, to hi2 = 5.
- x = −11: lo1 se chhota, to lo2 = −9 aur lo1 = −11.
- Candidates 7 · 5 = 35 aur (−11) · (−9) = 99 hain. Jawab 99.

Aur Example 3, `-1 -2 -3`, jahan har value negative hai:

- −1 aur −2 se shuru: hi1 = −1, hi2 = −2, lo1 = −2, lo2 = −1.
- x = −3: hi2 (−2) se bada nahi. lo1 (−2) se chhota, to lo2 = −2 aur lo1 = −3.
- Candidates (−1) · (−2) = 2 aur (−3) · (−2) = 6 hain. Jawab 6.

Kyunki humne asli values se shuru kiya, hi1 aur hi2 me −1 aur −2 hain, koi banawati 0 nahi.

"x > hi1" ke andar do moves ka order matter karta hai. Pehle purana hi1 hi2 me copy karo, phir x ko hi1 me daalo. Agar pehle `hi1 = x` likho, to purani value kho jaati hai, aur hi2 x ki doosri copy ban jaata hai. Example 1 me x = 7 par isse hi1 = hi2 = 7 aur nakli candidate 49 milta.

Har value zyada se zyada 4 baar compare hoti hai, to ye O(n) time aur O(1) extra memory hai.

**Ye 2 candidates hamesha kyun jeette hain?** List se koi bhi pair x ≤ y lo, aur signs dekho.

- **Dono 0 ya zyada.** hi1 kam se kam y hai. hi2 doosri sabse badi value hai, to wo kinhi bhi do values me se chhoti wali, yaani x, se kam se kam hai. Dono 0 ya zyada hain, to hi1 · hi2 ≥ y · x.
- **Dono 0 ya kam.** lo1 zyada se zyada x hai, aur lo2 zyada se zyada y, aur chaaron 0 ya kam hain. Size me |lo1| ≥ |x| aur |lo2| ≥ |y|. To lo1 · lo2 = |lo1| · |lo2| ≥ |x| · |y| = x · y.
- **Ek negative, ek positive.** Tab x · y < 0. Agar n = 2 hai, ye akela pair hai, aur dono candidates yahi product hain. Agar n ≥ 3, to ek teesri value z hai. Agar z ≥ 0, to hi1 aur hi2 dono 0 ya zyada hain, kyunki y aur z hain, to hi1 · hi2 ≥ 0. Agar z ≤ 0, to lo1 aur lo2 dono 0 ya kam hain, kyunki x aur z hain, to lo1 · lo2 ≥ 0. Dono tarah koi candidate kam se kam 0 hai, jo x · y ko harata hai. Jaise, `-5 3 2` me pair (−5, 3) −15 deta hai, par z = 2, 0 ya zyada hai, to hi1 · hi2 = 3 · 2 = 6 use harata hai.

Har case me 2 candidates me se ek kam se kam x · y jitna bada hai. To unka maximum hi jawab hai. Teesra case ek mazedaar baat bhi dikhata hai: **jawab sirf tab negative hota hai jab n = 2.**

Ab lalchane wala galat raasta. "Sabse bada product sabse bade numbers se aata hai", to tum hi1 · hi2 lekar ruk jaate ho. **Lekin ye galat jawab deta hai!** Example 2, `-10 -9 1 2`, par ye 2 · 1 = 2 print karta hai. Sahi jawab (−10) · (−9) = 90 hai. Negative numbers aam order palat dete hain: sabse chhoti values size me sabse badi ho sakti hain.

> **Note:** hi1, hi2, lo1, lo2 ko pehli 2 asli values se shuru karo, 0 se nahi. `hi1 = hi2 = 0` ke saath sab-negative list `-1 -2 -3` unhe kabhi update nahi karti aur 0 print hota hai. Agar C++ ya Java me sentinels use karo, to sabse badi ke liye `LLONG_MIN` / `Long.MIN_VALUE` aur sabse chhoti ke liye `LLONG_MAX` / `Long.MAX_VALUE` lo, aur sentinel ko kabhi guna mat karo.

## Code likho

Agar examples aur pseudocode saaf hain, to ye hissa aasan hai. Pehle sanity checks:

- Kya values aur dono products **64-bit** hain (C++ me `long long`, Java me `long`)? Kya guna khud 64 bit me hota hai?
- Kya `hi1, hi2, lo1, lo2` asli values se shuru hue?
- Jab nayi sabse badi value aaye, kya purana `hi1` pehle `hi2` me neeche jaata hai? `lo1` ke liye bhi wahi.
- Kya code `else if` use karta hai, taaki ek value `hi1` aur `hi2` dono na ban jaaye?
- JavaScript me kya product `BigInt` me liya gaya?

[[code-tabs]]

Bhashaon par kuch baatein:

- **C++:** `long long` values `hi1 * hi2` ko 64-bit product banati hain. Agar memory bachane ke liye values `int` me rakho, to `1LL * hi1 * hi2` likho.
- **Java:** `long` ke saath wahi. `StreamTokenizer` har value `double` me padhta hai, jo 2^53 tak exact hai, to ±10^9 safe hai.
- **Python:** integers kabhi overflow nahi hote, to sirf logic sahi karna hai.
- **JavaScript:** values plain number me aati hain, to hum unhe numbers ki tarah track karte hain aur sirf aakhri 2 products ko `BigInt` banate hain. `BigInt(7) * BigInt(5)` `35n` hai.

> **Note:** Size me 10^9 tak ke do numbers ka product size me zyada se zyada 10^18 hai, 64-bit limit lagbhag 9.2 · 10^18 se neeche. Aise teen numbers ka product 10^27 hoga aur fit nahi hoga. Type chunne se pehle hamesha size nikalo.

## Jaancho aur seekho

Chalo code ko sample par chalate hain aur 4 rakhi hui values ko badalte dekhte hain.

[[visual:product-dry-run]]

Pehle 2 numbers rakhi hui values shuru karte hain. Baaki 5 me se 4 kuch badalte hain aur sirf 1 kuch nahi badalta. Aakhir me do candidates 35 aur 99 hain, aur do sabse chhote jeette hain.

**Time complexity (samay):** O(n), ek pass, har value par zyada se zyada 4 comparisons: lagbhag 2 · 10^5 kadam. Sort O(n log n) tha, aur pair loop O(n²), lagbhag 2 · 10^10.

**Space complexity:** input ke alawa O(1), kyunki hum sirf 4 values rakhte hain.

Dilchasp observations:

- **Negative numbers "sabse bada" badal dete hain.** Sabse bada product list ke neeche se aa sakta hai.
- **Aksar poore sort se bahut kam chahiye.** Do sabse badi aur do sabse chhoti values ek pass me milti hain. Sorting sab kuch deta hai, par yahan sirf 4 numbers chahiye the.
- **Jawab sirf tab negative hai jab n = 2.** 3 ya zyada values me do ka sign same hota hai, aur unka product kam se kam 0 hai.
- **Types results ke baare me hain, inputs ke nahi.** Har value `int` me aati hai; product nahi.
- **O(n log n) aur O(n) dono hal paas hote hain.** n = 2 · 10^5 par sort lagbhag 36 ms leta hai. Contest me 2 line ka sort chhota aur galti karne me mushkil hai, to wo achha choice hai. Ek pass tab kaam aata hai jab numbers stream ki tarah aayein aur tum sabko rakh na sako.

Humne kaise test kiya:

- Brute force ne negatives, zeros aur repeats wali bahut si chhoti random lists jaanchi.
- Aisi lists jahan do bade negatives do sabse bade positives ko harate hain.
- Sab-negative lists, aur zeros wali lists, taaki 0 se shuru karna pakda jaaye.
- Ulte signs ke saath n = 2, negative jawab −10^18 ke liye.
- Badi values, taaki product 2^31 − 1 ke paar jaaye aur 32-bit arithmetic ghoom jaaye.
- Bina repeats ki badi lists, taaki pair loop ko sab jaanchna pade.

Aam galtiyan:

- Sirf do sabse badi values lena.
- 32 bit me guna karna, chahe result 64 bit me rakha ho.
- Rakhi hui values ko 0 se shuru karna.
- Nayi sabse badi value aane par `hi1` ko `hi2` me neeche le jaana bhoolna.
- Har pair jaanchna (bahut dheema).

Is chapter ke related sawaal: `closest-two-scores` (ek aur pair wala sawaal jise sorting, ya thoda sochna, O(n²) se neeche laata hai) aur `triple-sum-small` (jahan n itna chhota hai ki triple loop chal jaaye).

Interview follow-ups:

- **Sabse chhote product ka kya?** Cases ko ulta karo. Agar list me negative aur positive dono values hain, to sabse chhota product (sabse chhoti value) · (sabse badi value) hai: sort ke baad a[0] · a[n − 1]. `-10 -9 1 2` ke liye ye (−10) · 2 = −20 hai. Warna saari values 0 ki ek taraf hain, har product 0 ya zyada hai, aur sabse chhota product 0 ke sabse paas ki do values use karta hai: a[0] · a[1] jab sab 0 ya zyada hon, a[n − 2] · a[n − 1] jab sab 0 ya kam hon.
- **Teen values ke sabse bade product ka kya?** Teen sabse badi aur do sabse chhoti rakho. Jawab hi1 · hi2 · hi3 aur lo1 · lo2 · hi1 me se bada hai. `-10 -9 1 2 3` ke liye ye max(6, 270) = 270 hai. 10^9 tak ki values ke saath product 10^27 tak jaata hai, to C++ me `__int128` ya Java me `BigInteger` chahiye.
- **Agar do positions print karni hon?** Har rakhi hui value ke saath uski position rakho, aur jab value khiske to position bhi saath khiskao.
- **Agar ek value do baar use ho sakti, a_i · a_i ki tarah?** Tab squares bhi candidates me aa jaate hain. Sabse bada square hi1 · hi1 aur lo1 · lo1 me se bada hai, aur ye pair wale jawab se kabhi chhota nahi. `-10 -9 1 2` ke liye ye (−10) · (−10) = 100 hai.
- **Agar n zyada se zyada 3000 hota?** Tab pair loop lagbhag 4.5 · 10^6 checks karta aur aaram se paas hota. Constraint tay karta hai ki kaunsa idea chahiye, samasya nahi.

**Revision card:** jawab = max(hi1 · hi2, lo1 · lo2), do sabse badi aur do sabse chhoti values se; ek pass, O(n); products 10^18 tak, to 64-bit aur 64-bit guna; negative sirf tab jab n = 2.

**Minus guna minus plus hai: jab signs palat sakte hain, list ke dono kinare dekho.**
