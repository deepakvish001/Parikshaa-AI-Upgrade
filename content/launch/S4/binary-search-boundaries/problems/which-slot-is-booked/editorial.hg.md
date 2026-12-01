## Samasya

**`n` bookings start ke order me hain. Booking `i` minutes `s[i]` se `s[i] + d[i] - 1` tak rakhti hai, aur koi 2 bookings ek minute share nahi karti. `q` minutes `t` me se har ek ke liye us booking ka number print karo jiske paas `t` hai, ya 0 agar tractor khaali hai.**

```
Input:
5 3
10 11
25 1
40 16
70 21
100 31
25 60 90

Output:
2
0
4
```

5 bookings minutes 10 se 20, 25, 40 se 55, 70 se 90 aur 100 se 130 rakhti hain. Minute 25 booking 2 hai, jo bas wahi 1 minute chalti hai. Minute 60 booking 3 ke khatam hone ke baad (uska aakhri minute 55 hai) aur booking 4 ke shuru hone se pehle (70 par) aata hai, to tractor khaali hai: 0. Minute 90 booking 4 ka aakhri minute hai, kyunki `70 + 21 - 1 = 90`.

Ye har booking screen ke peeche ka sawaal hai: hall, doctor ka slot, court, tractor. "Is pal ye kiske paas hai?" Bahut se palon ke liye iska jawab tez dena ek binary search hai, par wo nahi jo tum pehle likhte ho.

## Samasya samjho

Statement ko hisson me todo:

- **Booking minutes ka ek tukda hai.** Ye `s[i]` par shuru hoti hai aur `d[i]` minute chalti hai, to iske minutes hain `s[i], s[i] + 1, ..., s[i] + d[i] - 1`. "Pehla khaali minute" ke matlab me iska **ant** `s[i] + d[i]` hai.
- **Bookings start ke order me hain aur overlap nahi karti.** `s[i] + d[i] ≤ s[i + 1]`: agli booking jaldi se jaldi is booking ke pehle khaali minute me shuru hoti hai.
- **Bookings chhoo sakti hain.** Jab `s[i] + d[i] = s[i + 1]`, to unke beech koi khaali minute nahi. Border wala minute baad wali booking ka hai.
- **Ek sawaal 1 minute `t` hai.** Jawab 1 se `n` tak ka booking number hai, ya 0.
- **Jawab booking ka number hai, minute nahi.** Bookings usi order me numbered hain jisme likhi hain, 1 se shuru.

Sample 1 ek table ki tarah:

| booking | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| index `i` | 0 | 1 | 2 | 3 | 4 |
| `s[i]` | 10 | 25 | 40 | 70 | 100 |
| `d[i]` | 11 | 1 | 16 | 21 | 31 |
| aakhri minute `s[i] + d[i] - 1` | 20 | 25 | 55 | 90 | 130 |

> **Note:** Lambai dhyaan se padho. `s` par shuru hone wali `d` minute ki booking minute `s + d` **nahi** rakhti. Minute 25 se 1 minute ki booking sirf minute 25 rakhti hai. Aakhri minute `s + d - 1` likho, ya `t < s + d` test karo, aur ek baar tay karo ki kaunsa use karoge.

Hal ka dhaancha:

```
read n, q and the bookings -> for each t: find the only booking that could hold t, check it -> print its number or 0
```

### Input ke sawaal

- Kitni bookings? **1 se 10^5 tak.**
- Kitne sawaal? **1 se 10^5 tak.** To `n · q` `10^10` ho sakta hai: har sawaal par har booking check karna bahut slow hai.
- Minutes kitne bade? **10^9 tak.** Ek minute, ek start aur `s + d` sab zyada se zyada `10^9 + 1` rehte hain, jo 32-bit `int` me aata hai (limit 2147483647 hai). Indexes 10^5 se neeche hain, aur `mid = lo + (hi - lo) / 2` phir bhi aadat banaye rakhta hai.
- Kya booking 1 minute ki ho sakti hai? **Haan,** `d[i] = 1`. Tab wo sirf minute `s[i]` rakhti hai.
- Kya sawaal pehli booking se pehle ya aakhri ke baad aa sakta hai? **Haan.** Jawab 0 hai.

### Output ke sawaal

- Kitni lines? **Har sawaal ki 1, `q` lines.**
- Kaunsi values mumkin hain? **0 se `n`.** 0 matlab khaali.
- Kya 2 bookings ek hi minute rakh sakti hain? **Nahi.** To har minute ka zyada se zyada 1 jawab hai.

## Hal tak pahuncho

Kuch minutes haath se hal karte hain.

**Example 1:** Sample 1, minute `t = 60` → `0`.

**Kyun ye example?** Minute 2 bookings ke beech hai. Left se "sabse paas aane wali" booking, booking 3, pehle hi khatam ho chuki hai. Jo solution sahi booking dhoondhta hai par uska ant check karna bhool jaata hai wo yahan 3 print karta hai.

**Example 2:** Sample 1, minute `t = 90` → `4`.

**Kyun ye example?** Minute 90 booking 4 ka bilkul aakhri minute hai (`70 + 21 - 1 = 90`). Uske baad wala minute, 91, khaali hai. Yahin `t < s + d` aur `t <= s + d` alag hote hain: yahan dono haan kehte hain, par minute 91 par sirf sahi wala na kehta hai.

**Example 3:** Sample 2, bookings `(0, 1)`, `(5, 5)`, `(999999999, 2)` aur minutes `4` aur `10` → `0` aur `0`.

**Kyun ye example?** Booking 2 minutes 5 se 9 rakhti hai. Minute 4 uske shuru hone se 1 minute pehle hai, aur minute 10 uske khatam hone ke 1 minute baad. Dono khaali hain. Minute 10 theek `s + d` hai, classic off-by-one.

**Example 4:** Sample 3, chhooti bookings `(1, 3)`, `(4, 3)`, `(7, 1)` aur minutes `3` aur `4` → `1` aur `2`.

**Kyun ye example?** Booking 1 1 se 3 rakhti hai, booking 2 4 se 6. Unke beech koi khaali minute nahi. Minute 4 booking 1 ka `s + d` hai, par khaali nahi: wo booking 2 ka hai. Jawab us booking se aana chahiye jo sabse baad me shuru hui, "theek pehle wali booking" se nahi.

Example 1 ko haath se karte hain, booking 1 se shuru karke. Sawaal minute 60 hai:

- booking 1 10 par shuru hoti hai. 10 ≤ 60, to wo shuru ho chuki hai. Uska aakhri minute 20 < 60 hai, to wo khatam ho chuki hai.
- booking 2 25 ≤ 60 par shuru hoti hai. Aakhri minute 25: khatam.
- booking 3 40 ≤ 60 par shuru hoti hai. Aakhri minute 55: khatam.
- booking 4 70 > 60 par shuru hoti hai. Wo abhi shuru nahi hui, aur uske baad wali koi bhi nahi.

To koi booking minute 60 nahi rakhti, aur jawab 0 hai.

Observations:

- **Kisi bhi minute `t` ke liye bookings 2 groups me batti hain:** jo `t` tak shuru ho chuki (`s[i] ≤ t`) aur jo `t` ke baad shuru hoti hain. Starts badhte hain, isliye pehla group list ka prefix hai.
- **`t` ke baad shuru hone wali booking kabhi `t` nahi rakh sakti.** Uska pehla minute baad me hai.
- **`t` tak shuru hui bookings me sirf aakhri wali abhi chal rahi ho sakti hai.** Har pehle wali agli ke shuru hone se pehle khatam hoti hai, aur agli `t` tak shuru ho chuki, to pehle wali `t` tak khatam ho chuki thi.
- **To theek 1 candidate hai:** `s[i] ≤ t` wali aakhri booking. Check karo ki kya `t < s[i] + d[i]`. Agar haan, wahi jawab hai; agar nahi, ya koi candidate nahi, to jawab 0 hai.

**Pehle ek galat mod.** Ab tak ke lessons ek value dhoondhte the: "sorted list me `x` dhoondho". To haath likh deta hai "pehli booking jiska start kam se kam `t` hai", ek lower bound. Example 2 par, minute 90, pehla start jo kam se kam 90 hai wo 100 hai, booking 5. Wo minute 90 nahi rakhti, to jawab 0 aata hai. **Par ye galat jawab deta hai!** Jo booking minute 90 rakhti hai wo 70 par shuru hui, 90 se pehle. Jo booking `t` rakhti hai wo `t` par ya usse pehle shuru hui, to search ko `t` ke left side dekhna hai, right nahi. Lower bound sahi booking tabhi dhoondhta hai jab `t` theek ek start minute ho. **Seekh: search likhne se pehle shabdon me bolo ki tumhe kaunsa element chahiye aur wo target ke kis taraf hai. "`t` par ya usse pehle ka aakhri start" ek last true hai, first true nahi.**

**Doosra galat mod.** Ab koi `s[i] ≤ t` wali aakhri booking sahi dhoondhta hai aur seedha uska number print kar deta hai. Example 1 par, minute 60, wo booking 3 hai. **Par ye galat jawab deta hai!** Booking 3 minute 60 tak shuru ho chuki thi, par minute 55 par khatam ho gayi. Sabse aakhir me shuru hona abhi bhi chalna nahi hai. **Seekh: search sirf ek candidate dhoondhti hai. Candidate ko abhi bhi check paas karna hai.**

**Teesra, chhota wala.** End check lagaane ke baad koi `t <= s[i] + d[i]` likhta hai. Example 3 par, minute 10, candidate booking 2 hai (`s = 5`, `d = 5`), aur `10 <= 10` haan kehta hai. **Par ye galat jawab deta hai!** Minute 10 booking 2 ke baad ka pehla khaali minute hai. **Seekh: `s + d` booking ke baad ka pehla minute hai. Test `t < s + d` hai, strict.**

### Brute force

Seedha tareeka har sawaal par book chalta hai:

```
for each question t:
    ans = 0
    for i = 0 .. n - 1:
        if s[i] > t: stop        (no later booking can hold t)
        if t < s[i] + d[i]: ans = i + 1, stop
    print ans
```

Ye saaf taur par sahi hai: ye bookings ko start ke order me dekhta hai, jaise hi koi booking `t` rakhe ruk jaata hai, aur jab bookings `t` ke baad shuru hon tab ruk jaata hai.

Kitna slow hai? Season me der wala sawaal lagbhag poori book chalta hai. `n = q = 10^5` ke saath ye `10^10` steps tak hai. Hamare sabse mushkil tests me (5.5 · 10^4 bookings aur 7.5 · 10^4 sawaal, sab aakhri booking ke shuru hone ke baad ke minutes par) ye lagbhag `4.1 · 10^9` steps hai, aur C++ version 1 second ki limit ke saamne 3 seconds se zyada leta hai.

Barbaadi kahan hai? Brute force har booking ke liye "kya ye booking `t` tak shuru ho chuki?" check karta hai, har baar 1. Par wo jawab haan, haan, haan, ..., phir na hai, kyunki starts sorted hain. Ek baar palatne wale predicate ko chalne ki zaroorat nahi.

### Optimal

**Step 1: candidate ko last true se dhoondho.** Predicate `s[i] <= t` hai. Ye bookings ke ek prefix par true hai. Hume wo aakhri index chahiye jahan ye true ho. Closed template ke saath: agar `s[mid] <= t`, to `mid` ek candidate hai, aur baad wala bhi ho sakta hai, to `mid` save karo aur right jao. Warna left jao.

```
lo = 0, hi = n - 1, idx = -1
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if s[mid] <= t: idx = mid, lo = mid + 1
    else: hi = mid - 1
```

Default `idx = -1` ka matlab hai "minute `t` tak koi booking shuru nahi hui", jo tab hota hai jab `t` pehle start se pehle ho.

**Step 2: candidate check karo.** Agar `idx >= 0` aur `t < s[idx] + d[idx]`, to jawab `idx + 1` hai (bookings 1 se numbered hain). Warna jawab 0 hai.

Example 1 ko haath se chalao, minute 60, starts `10 25 40 70 100` ke saath:

- `lo = 0`, `hi = 4`, `mid = 2`. `s[2] = 40 <= 60`: true. `idx = 2` save karo, `lo = 3`.
- `lo = 3`, `hi = 4`, `mid = 3`. `s[3] = 70 <= 60`: false. `hi = 2`.
- `lo = 3 > hi = 2`: ruko. `idx = 2`, booking 3.

Check: `60 < 40 + 16 = 56`? Nahi. Jawab 0 hai.

Ab minute 90:

- `mid = 2`: `40 <= 90`, true, `idx = 2`, `lo = 3`.
- `lo = 3`, `hi = 4`, `mid = 3`: `70 <= 90`, true, `idx = 3`, `lo = 4`.
- `lo = 4`, `hi = 4`, `mid = 4`: `100 <= 90`, false, `hi = 3`.
- `idx = 3` ke saath ruko, booking 4.

Check: `90 < 70 + 21 = 91`? Haan. Jawab 4 hai.

Aur minute 25:

- `mid = 2`: `40 <= 25`, false, `hi = 1`.
- `lo = 0`, `hi = 1`, `mid = 0`: `10 <= 25`, true, `idx = 0`, `lo = 1`.
- `lo = 1`, `hi = 1`, `mid = 1`: `25 <= 25`, true, `idx = 1`, `lo = 2`.
- `idx = 1` ke saath ruko, booking 2. Check: `25 < 25 + 1 = 26`? Haan. Jawab 2 hai.

Predicate me `<=` par dhyaan do. Minute 25 theek booking 2 ka start hai, aur booking 2 ko "minute 25 tak shuru ho chuki" ginna hai. `<` ke saath search booking 1 par rukti, jo khatam ho chuki hai, aur 0 print karti.

Example 4 par, chhooti bookings, minute 4: starts `1 4 7` hain. Aakhri start `<= 4` 4 hai, booking 2, aur `4 < 4 + 3` sach hai. Booking 1 kabhi candidate banti hi nahi, to sawaal "kya border minute pehle wali booking ka hai?" kabhi uthta hi nahi. Search khud iska jawab de deti hai.

**Ek tasveer jo madad karti hai.** Season ko minutes ki ek lambi line ki tarah banao aur bookings ko us par bars ki tarah, left se right, kuch ke beech gaps ke saath. Minute `t` par ek pin lagao. Pin se left chalo: pehla bar start jo tumhe milta hai wo candidate ka hai. Ya to pin us bar ke andar hai, ya bar pin se pehle khatam ho gaya aur pin ek gap me khada hai. Teesra case nahi hai, kyunki bars kabhi overlap nahi karte, aur pin ke right ka koi bar waapas us tak nahi pahunch sakta. Binary search bas "pin se left chalo" ka tez tareeka hai, har bar dekhe bina.

**Wahi search doosri taraf se.** Ant bhi sorted hain: kyunki `s[i] + d[i] ≤ s[i + 1]`, aakhri minutes `s[i] + d[i] - 1` bhi badhte hain. To tum **pehli** booking bhi dhoondh sakte ho jiska aakhri minute `>= t` hai (ek first true), aur phir check karo ki wo shuru ho chuki, `s[i] <= t`. Example 1 par, minute 60, pehla aakhri minute `>= 60` 90 hai, booking 4, aur uska start 70 60 ke baad hai, to jawab phir se 0 hai. Dono tareeke us akeli booking ko dhoondhte hain jo `t` rakh sakti hai; bas ulti taraf se aate hain. Hum start wala version use karte hain kyunki sawaal "aakhir me kaun shuru hua?" bolna aasaan hai, aur kyunki end check `t < s + d` half-open lambai ko 1 jagah rakhta hai.

**C++.**

```cpp
int lo = 0, hi = n - 1, idx = -1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (s[mid] <= t) {
        idx = mid;
        lo = mid + 1;
    } else {
        hi = mid - 1;
    }
}
int ans;
if (idx >= 0 && t < s[idx] + d[idx]) ans = idx + 1;
else ans = 0;
```

**Java.**

```java
int lo = 0, hi = n - 1, idx = -1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (s[mid] <= t) {
        idx = mid;
        lo = mid + 1;
    } else {
        hi = mid - 1;
    }
}
int ans;
if (idx >= 0 && t < s[idx] + d[idx]) ans = idx + 1;
else ans = 0;
```

Check `idx >= 0` pehle aata hai taaki `s[idx]` kabhi `idx = -1` ke saath na padha jaaye. Java me wo read exception phenkta; C++ me wo vector ke bahar padhta, jo undefined behaviour hai aur kuch bhi print kar sakta hai.

**Ye sahi kyun hai?** Maan lo `j` `s[j] <= t` wala aakhri index hai. `j` ke baad ke har index par `s[i] > t` hai, to wo bookings minute `t` ke baad shuru hoti hain aur use nahi rakh sakti. `j` se pehle ke har index par `s[i] + d[i] <= s[i + 1] <= ... <= s[j] <= t` hai, to wo bookings minute `t` tak khatam ho chuki. Sirf booking `j` bachti hai, aur wo `t` theek tab rakhti hai jab `s[j] <= t < s[j] + d[j]`; pehla aadha `j` ke chunaav se sach hai. Agar koi `j` nahi hai, to har booking `t` ke baad shuru hoti hai, aur jawab 0 hai. Search last-true template ke invariant se `j` dhoondhti hai: `lo` ke left ka har index pakka `s[i] <= t` maanta hai, `hi` ke right ka har index pakka nahi, aur `idx` ab tak dekha gaya sabse bada true index hai.

> **Note:** Library bhi candidate dhoondh sakti hai. C++ me `upper_bound(s.begin(), s.end(), t) - s.begin()` un starts ki ginti hai jo `<= t` hain, to candidate index usme se 1 kam hai. Python me ye `bisect_right(s, t) - 1` hai. Dono wahi last true hain. Phir bhi loop ek baar khud likhna faayde ka hai, kyunki agle problems aisi searches maangte hain jo library me nahi hain.

**Complexity ke dabbe.** Brute force har sawaal par O(n) hai, kul O(n · q). "Sorted list me position dhoondho" ke liye har sawaal par O(log n) natural target hai. Kya hum neeche ja sakte hain? Agar saare sawaal pehle se pata hote, to hum unhe sort karke bookings aur sawaalon ko saath sweep kar sakte the: sort ke liye O(q log q) aur phir sweep ke liye O(n + q). Par yahan sawaal ek fixed order me aate hain aur output ko usi ke peeche chalna hai, aur binary search pehle hi kaafi tez hai.

## Code likho

Candidate wala idea saaf ho to code chhota hai. Pehle sanity checks:

- Kya predicate `s[mid] <= t` hai, `<=` ke saath, taaki theek `t` par shuru hone wali booking gine?
- True ke baad kya search `mid` save karke right jaati hai (`lo = mid + 1`)?
- Kya default `idx = -1` hai, har booking se pehle wale minute ke liye?
- Kya `s[idx]` padhne se pehle `idx >= 0` check hua?
- Kya end test `t < s[idx] + d[idx]` hai, strict?
- Kya print hua number `idx + 1` hai, `idx` nahi?

**Input size ke baare me.** Sabse bade tests me lagbhag 5.5 · 10^4 bookings aur 7.5 · 10^4 sawaal hain, lagbhag 900 KB input, aur stated limits har ek ke 10^5 allow karti hain. C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, Java chhoti `In` class (ek `BufferedReader` ek `StringTokenizer` ke saath), aur dono output 1 string me jama karke ek baar print karte hain.

**Brute force ke khilaaf test karo.** Chhote minutes wali random books banao: lambai 1 se 4 aur gaps 0, 1 ya 3 minute, taaki chhooti bookings, 1 minute ki bookings aur 1 minute ke gaps sab aayein. 0 se aakhri booking ke thoda aage tak har minute ke baare me poochho, aur walk se milao. Chhote minutes ke saath har border case kuch hi runs me aa jaata hai: `t = s`, `t = s + d - 1`, `t = s + d`, aur pehli booking se pehle ka ek minute. 10^9 tak ke random minutes lagbhag kabhi border par nahi girte, aur off-by-one pass ho jaata.

**Samples par bugs kaise dikhte hain.** Har galat mod ek sample par dikhta hai, isiliye samples aise chune gaye. Off-by-one `t <= s + d` Sample 2 par `1 0 2 2 3` print karta hai: chauthi line, minute 10, 0 honi chahiye. Lower-bound search Sample 1 par `2 0 0` print karti hai: minute 25 sirf isliye sahi aata hai kyunki 25 theek booking 2 ka start hai, aur minute 90 chhoot jaata hai, jo booking 4 ke andar hai. Gayab end check Sample 1 par `2 3 4` print karta hai: minute 60 ko booking 3 mil jaati hai. Agar tumhara output inme se 1 se milta hai, to tum jaante ho kaunsi line theek karni hai.

[[code-tabs]]

C++ aur Java code line by line milte hain: bookings ko 2 arrays me padho, phir har minute ke liye search aur check chalao, aur 1 line jodo. Python code wahi program hai aur expected outputs likhta hai. C version `sprintf` se 1 buffer me output banata hai, aur JavaScript version har number ek saath padhta hai.

## Jaancho aur seekho

Code ko Sample 1 par chalate hain. Har minute ke liye hum dekhte hain ki search kaise tab tak shuru hui aakhri booking tak simatti hai, aur phir check.

[[visual:tractor-slot-dry-run]]

Minute 25 ke liye search booking 2 par khatam hoti hai, jo use rakhti hai. Minute 60 ke liye wo booking 3 par khatam hoti hai, jo khatam ho chuki hai, to jawab 0 hai. Minute 90 ke liye wo booking 4 par khatam hoti hai, jo minute 90 tak chalti hai. Print hui lines 2, 0 aur 4 hain.

**Time complexity:** bookings padhne me O(n), aur har sawaal par search ke liye O(log n) plus check ke liye O(1), to O(n + q · log n). `n = q = 10^5` ke liye ye lagbhag `1.7 · 10^6` comparisons hain, brute force ke `10^10` tak ke saamne.

**Space complexity:** 2 arrays ke liye O(n).

Dilchasp observations:

- **Disjoint sorted intervals ke liye ek point ka zyada se zyada 1 candidate hai:** aakhri interval jo us par ya usse pehle shuru hota hai. Yahi mukhya baat hai, aur isse "sorted" aur "disjoint" dono chahiye.
- **Search aur check 2 alag kaam hain.** Search sirf starts use karti hai. Check sirf 1 booking use karta hai. Unhe alag rakhna har ek ko simple rakhta hai, aur har bug 1 jagah rehta hai.
- **Last true first true ka aaina hai.** "Aakhri start `<= t`" hai "pehle start `> t` se 1 pehle", isiliye `upper_bound - 1` wahi index deta hai.
- **Half-open ant aasaan hain.** Booking ko "start aur pehla khaali minute" (`s` aur `s + d`) ki tarah rakhna test ko `s <= t < s + d` banata hai aur chhooti bookings ko bina special case ke fit karta hai.
- **Default value ek asli jawab hai.** `idx = -1` wo hai jo search har booking se pehle wale minute ke liye batati hai, aur code use 0 me badal deta hai.

Humne kaise test kiya:

- Brute force ne, book chal kar, har chhota test check kiya.
- Random bookings ke theek `s`, `s + d - 1`, `s + d` aur `s - 1` wale minutes siron par har off-by-one pakadte hain.
- Chhooti bookings check karti hain ki border minute baad wali booking ko jaata hai.
- 1 minute ki bookings wali books `d = 1` check karti hain.
- Pehli booking se pehle ke minutes default `idx = -1` check karte hain; gaps ke minutes gayab end check pakadte hain.
- Season me der ke minutes par sawaal, 5.5 · 10^4 bookings par, walk ko bahut slow kar dete hain.
- Minute 0 aur minute 10^9 par bookings range ke sire check karti hain.

Aam galtiyan:

- Aakhri start `<= t` ki jagah pehla start `>= t` dhoondhna.
- Candidate ko check kiye bina print karna ki wo `t` par abhi bhi chal rahi hai.
- `t <= s + d` test karna, jo pehla khaali minute booking ko de deta hai.
- Search me `<` use karna, jo theek `t` par shuru hone wali booking chhod deta hai.
- Booking number ki jagah 0-based index print karna.
- `idx = -1` hone par `s[idx]` padhna.

Is chapter ke related problems: `rate-card-on-date` (dates par wahi last true, bina end check ke), `last-affordable-day` (sorted price list par last true) aur `farthest-stop-on-pass` (prefix sums par last true).

Interview follow-ups:

- **Agar bookings overlap kar sakein to?** Tab ek minute ki kai bookings ho sakti hain, aur aakhri start `<= t` khatam ho chuki ho sakti hai jabki ek pehle wali, lambi booking abhi bhi chal rahi ho. Tumhe aur structure chahiye, jaise ends ka prefix maximum, ya interval tree, ya sorted sawaalon par sweep.
- **Agar sawaalon ke beech bookings judein aur cancel hon to?** Unhe start par chalne wale balanced tree me rakho: C++ me `std::map` ke saath `upper_bound` aur ek step peeche, Java me `TreeMap.floorEntry(t)`. Har operation O(log n) hai.
- **Agar mechanic `t` par ya uske baad ka agla khaali minute poochhe to?** Agar `t` khaali hai, to wahi `t` hai. Warna candidate ke `s + d` par koodo; agar agli booking theek wahan shuru hoti hai, to koodte raho. Har booking ke liye uski chhooti bookings ki run ka ant pehle se nikaal lo taaki kood O(1) ho.
- **Agar sawaal ho ki `a` aur `b` ke beech kitne minute booked hain?** Lambaiyon ke prefix sums use karo, `a` aur `b` se kati bookings ke liye 2 binary searches ke saath, aur adhoore tukde jodo.
- **Agar minutes 10^18 tak jaayein to?** Har minute aur `s + d` ke liye `long long` / `long` use karo, jo warna overflow ho sakta hai. Search khud nahi badalti.

**Revision card:** candidate = `s[i] <= t` ka last true (`mid` save karo, right jao; default -1); jawab = `idx + 1` agar `idx >= 0` aur `t < s[idx] + d[idx]`, warna 0; har sawaal O(log n); kabhi pehla start `>= t` mat dhoondho, kabhi end check mat chhodo, aur minute `s + d` ko kabhi booked mat gino.

**Sorted, disjoint intervals ke liye interval ko seedha mat dhoondho: aakhri shuru hua interval dhoondho, aur phir usse wo ek sawaal poochho.**
