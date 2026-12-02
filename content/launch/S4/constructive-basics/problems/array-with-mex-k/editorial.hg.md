## Samasya

**Har request `(n, k)` ke liye 0 se `10^9` tak ke `n` numbers print karo (repeats allowed) jinka MEX, yaani sabse chhota non-negative number jo nahi aata, theek `k` ho. Agar ye namumkin hai, to `-1` print karo.**

```
Input:
4
4 2
3 5
3 0
2 2

Output:
0 1 3 3
-1
1 1 1
0 1
```

Request 1: 4 players aur board ko 2 dikhana hai. `0 1 3 3` me numbers 0 aur 1 pehne gaye hain aur 2 nahi, to pehla khaali number 2 hai. Request 2: 3 players kabhi 5 alag numbers 0, 1, 2, 3, 4 nahi pehen sakte, to `-1`. Request 3: board ko 0 dikhana hai, to koi 0 nahi pehen sakta; `1 1 1` ye kar deta hai. Request 4: `0 1` 2 ko khaali chhodta hai.

Ye ek **construction** problem hai jisme kai sahi jawab hain. Request 1 ke liye `1 0 0 7` bhi utna hi accha hai jitna `0 1 3 3`.

## Samasya samjho

Khaas shabd hai **MEX**: "minimum excluded". Jerseys ke numbers dekho, phir 0 se upar chalo: kya 0 hai? Kya 1 hai? Pehla number jo **nahi** hai, wahi MEX hai. Kuch jaldi wale examples:

- `0 1 3 3` → 0 haan, 1 haan, 2 nahi → MEX 2.
- `1 1 1` → 0 nahi → MEX 0.
- `0 1 2 3` → 0..3 sab hain, 4 nahi → MEX 4.
- `5 0 2` → 0 haan, 1 nahi → MEX 1. 5 aur 2 se koi fark nahi padta.

To "MEX theek `k` hai" ka matlab ek saath 2 cheezein:

- **Har number `0, 1, ..., k - 1` kam se kam ek baar aata hai.**
- **Number `k` nahi aata.**

`k` se upar ke numbers poori tarah azaad hain: wo aayein ya na aayein, jitni baar chahein, aur MEX kabhi nahi badalte.

Solution ka dhaancha, use jaanne se pehle:

```
read n, k -> can n players cover 0..k-1? -> no: print -1 -> yes: 0..k-1, then fillers that are not k
```

> **Note:** MEX wale tasks me condition ko hamesha "kya maujood hona chahiye" aur "kya gaayab hona chahiye" me baanto. Yahan maujood wala hissa `0..k - 1` hai aur gaayab wala sirf `k`. Baaki sab azaad hai, aur azaad hisson me hi constructions aasaan hoti hain.

### Input ke baare me sawaal

- Kitni requests? **10^4 tak.**
- `n` kitna bada? **1 se 10^5 tak,** aur saari requests ke `n` milakar zyada se zyada 10^5.
- `k` kitna bada? **0 se 10^9 tak.** `n` se bahut bada bhi allowed hai. Jo program pehle check kiye bina `k` baar loop chalaaye, wo musibat me padega.
- Kya `k` 0 ho sakta hai? **Haan.** Tab kuch bhi zaroori nahi, aur 0 gaayab hona chahiye.

### Output ke baare me sawaal

- Kya repeats allowed hain? **Haan,** 2 players same number pehen sakte hain.
- Kaunsi range? **0 se `10^9` tak.** Koi negative number nahi.
- Kya jawab unique hai? **Nahi.** `k < n` ke liye extra players ke kai options hain.
- `-1` kab sahi hai? **Hum ek sateek rule dhoondhenge.** Jawab maujood ho tab `-1` print karna galat hai.

Ab hum task jaante hain. Chalo solution dhoondhte hain.

## Hal tak pahuncho

Pehle chhote cases haath se solve karo. Rule aise hi saamne aata hai.

**Example 1:** `n = 4, k = 2` → `0 1 3 3`.

**Kyun ye example?** Isme zaroori numbers se zyada players hain. 2 zaroori numbers 0 aur 1 hain, aur 2 players bach jaate hain. Wo **bache hue** players hi poori mushkil hain: wo kya pehnein?

**Example 2:** `n = 3, k = 5` → `-1`.

**Kyun ye example?** Ye namumkin wali kism hai. Koi number likhne se pehle hi hum gin sakte hain: board ko 5 alag numbers chahiye, aur sirf 3 players hain. Ginti bina kuch aazmaaye namumkin hona saabit kar deti hai.

**Example 3:** `n = 3, k = 0` → `1 1 1`.

**Kyun ye example?** `k = 0` rule ko palat deta hai: kuch zaroori nahi, aur 0 mana hai. Jo program bachi jagahon ko 0 se bhare "kyunki 0 hamesha surakshit hai", wo yahan toot jaata hai.

`n = 1` aur `n = 2` ke har case ko index 0 se shuru karke haath se karte hain:

- `n = 1, k = 0`: player 0 nahi pehen sakta. 1 pehno. MEX 0.
- `n = 1, k = 1`: player ko 0 pehenna hai. `0`. MEX 1.
- `n = 1, k = 2`: humein 0 aur 1 chahiye, 2 alag numbers, 1 player ke saath. Namumkin.
- `n = 2, k = 0`: `1 1`.
- `n = 2, k = 1`: `0`, aur doosra player 1 ke alawa kuch bhi: `0 2`.
- `n = 2, k = 2`: `0 1`. Kuch nahi bachta.
- `n = 2, k = 3`: 0, 1, 2 chahiye. Namumkin.

Pattern saaf hai: **ye theek tab chalta hai jab `k ≤ n`.**

### Brute force

Seedha tareeka: `n` numbers ki har list aazmao aur uska MEX nikaalo. Numbers `10^9` tak ja sakte hain, par bade numbers ki zaroorat nahi: agar koi jawab maujood hai, to ek aisa hai jo sirf `0..n + 1` use karta hai (hum use neeche banayenge). To brute force `0..n + 1` se har list aazmaata hai:

```
for every list a of n values, each in 0..n+1:
    if mex(a) == k: print a, stop
print -1
```

Ye chhote `n` ke liye sahi hai, aur yahi hamara `brute.py` hai.

Ye kitna slow hai? `(n + 2)^n` lists hain. `n = 5` ke liye ye 7^5 = 16807 hai, theek. `n = 10` ke liye 12^10, lagbhag 6 · 10^10. `n = 10^5` ke liye kisi bhi computer ke bas ka nahi. Aur agar values ko badhne dein, to ye ye saabit karne ke liye ki `n = 3, k = 5` namumkin hai, hamesha chalta rahega. Search bas ek checking tool hai.

### Optimal

**`-1` ka rule.** MEX `k` ke liye numbers `0, 1, ..., k - 1` sab aane chahiye. Ye `k` **alag** numbers hain. Har player sirf 1 number pehenta hai, to kam se kam `k` players chahiye: `k ≤ n`. Agar `k > n`, to numbers ka koi chunaav kaam nahi karta, aur hum `-1` print karte hain. Ye ek **counting invariant** hai: koi bhi arrangement `n` players se `n` se zyada alag numbers nahi dikhwa sakti.

**`k ≤ n` ke liye construction.**

1. Pehle `k` players ko numbers `0, 1, ..., k - 1` do. Ab `k` se neeche ka har number pehna gaya.
2. Baaki `n - k` players me se har ek ko number `k + 1` do.

**Ye valid kyun hai?**

- **`k` se neeche sab maujood hai:** step 1 har ek ko kisi jersey par daalta hai.
- **`k` gaayab hai:** step 1 sirf `k` se neeche ke numbers use karta hai, aur step 2 sirf `k + 1`. Dono me se koi `k` nahi.
- **To MEX theek `k` hai:** 0 se upar chalte hue, humein `0, 1, ..., k - 1` milte hain aur phir `k` chhoot jaata hai.
- **Ginti `n` hai:** step 1 me `k` players aur step 2 me `n - k`.
- **Range theek hai:** sabse bada number `k + 1 ≤ n + 1 ≤ 100001` hai, `10^9` se bahut neeche, aur kuch negative nahi.

Edge cases ka kya? Agar `k = 0`, to step 1 kuch nahi deta aur step 2 sabko `1` deta hai: kahin 0 nahi, MEX 0. Agar `k = n`, to step 2 kuch nahi deta: list theek `0..n - 1` hai, MEX `n`. Dono ek hi recipe se dhak jaate hain, jo is baat ka sanket hai ki recipe sahi hai.

To rule sateek hai: **`-1` theek tab jab `k > n`; warna `0, 1, ..., k - 1` ke baad `k + 1` ki `n - k` copies.**

`k + 1` hi kyun, kuch aur kyun nahi? Koi bhi filler chalta hai jab tak wo **`k` nahi** hai. Agar `k ≥ 1`, to filler 0 bhi chalega, kyunki 0 pehle se maujood hai aur use repeat karne se kuch nahi badalta. Par `k = 0` ke liye 0 fail hota hai. Filler `k + 1` **har** `k` ke liye chalta hai, to humein kabhi special case nahi chahiye. Aise tukde chunna jinhe special case na chahiye, ek banane laayak aadat hai.

Example 1 chalaate hain: `n = 4, k = 2`. Kya `k ≤ n`? `2 ≤ 4`, haan. Step 1: `0 1`. Step 2: `4 - 2 = 2` players ko `3`: `0 1 3 3`. MEX check karo: 0 haan, 1 haan, 2 nahi. Ye 2 hai.

Ab Example 3: `n = 3, k = 0`. Kya `0 ≤ 3`? Haan. Step 1 kuch nahi likhta, kyunki 0 se neeche koi number nahi. Step 2 saare 3 players ko number `0 + 1 = 1` deta hai: `1 1 1`. Upar chalte hue 0 pehle hi gaayab hai, to MEX 0 hai. Aur doosre sample ka `n = 5, k = 3`: step 1 `0 1 2` likhta hai, step 2 baaki 2 players ko `4` deta hai, to `0 1 2 4 4`. Upar chalte hue: 0, 1, 2 hain, 3 nahi. MEX 3.

`k` se upar ka filler kabhi nuksaan kyun nahi kar sakta? MEX wali chaal **pehle** gaayab number par rukti hai. Chaal `0, 1, ..., k` check karti hai aur `k` par ruk jaati hai, kyunki `k` gaayab hai. Wo `k + 1` ko dekhti tak nahi. To fillers `k + 1`, `k + 7` ya `10^9` kuch bhi ho sakte the; board har baar `k` hi dikhaata.

Ab lalchaane wale galat mod.

Pehla galat mod bachi jagahon ko khud `k` se bharna hai, shayad isliye ki "`k` hi wo number hai jiski humein parwaah hai". `n = 4, k = 2` ke liye ye `0 1 2 2` print karta hai. **Par isse galat jawab aata hai!** Upar chalo: 0 haan, 1 haan, 2 haan, 3 nahi. MEX 3 hai. Seekh: sirf ek number jo **kabhi** nahi aana chahiye wo `k` hai. `k` se bharna condition ka "gaayab" wala hissa tod deta hai.

Doosra galat mod 0 se bharna hai. Ye bahut surakshit lagta hai: 0 sabse chhota number hai, aur board par pehle se hai. Ye har `k ≥ 1` ke liye chalta hai. Par `k = 0` ke liye 0 gaayab hona chahiye, aur `0 0 0` ka MEX 1 hai. Is filler wala program har wo sample paas karta hai jisme `k ≥ 1` ho aur jaise hi `k = 0` aaye, fail ho jaata hai. Seekh: har parameter ki sabse chhoti value test karo, yahan `k = 0`.

Teesra galat mod `-1` ke rule me off-by-one hai: "MEX `n` ke liye numbers `0..n` chahiye, yaani `n + 1` numbers", to ye `k ≥ n` par `-1` print karta hai. Par MEX `k` ko `0..k - 1` chahiye, jo `k` numbers hain, `k + 1` nahi. `k` khud **gaayab** hona chahiye, to uske liye koi player nahi lagta. `n = 2, k = 2` ke liye jawab `0 1` maujood hai. Seekh: range ke elements dhyaan se gino: `0..k - 1` me theek `k` elements hain.

Chautha galat mod `-1` ko poori tarah bhool jaana hai: `k > n` ke liye program `0, 1, ..., n - 1` print karta hai aur ummeed karta hai. Uska MEX `n` hai, `k` nahi. Checker MEX nikaalta hai aur use reject karta hai. Seekh: statement me har "ya -1 print karo" ka matlab hai ki ek case hai jahan wahi akela sahi jawab hai, aur tumhe uski condition dhoondhni hai.

> **Note:** MEX problems ka checker contestant par bharosa nahi karta. Wo `k ≤ n` khud tay karta hai, aur printed list ke saare numbers ek set me daalkar 0 se upar chalta hai jab tak gaayab number na mile. Apni construction test karte waqt yahi check apne dimaag me likho.

**C++: `k > n` check karo, phir 0..k-1, phir fillers k + 1.**

```cpp
if (k > n) { out += "-1\n"; continue; }
vector<long long> arr;
for (long long v = 0; v < k; v++) arr.push_back(v);
for (long long i = k; i < n; i++) arr.push_back(k + 1);
for (long long i = 0; i < n; i++) {
    out += to_string(arr[i]);
    out += (i + 1 < n ? ' ' : '\n');
}
```

Check `k > n` **pehle** aata hai. Iske bina, bade `k` ke liye pehla loop `10^9` baar tak chalta, bahut slow aur bahut zyada memory.

**Java: wahi.**

```java
if (k > n) { out.append("-1\n"); continue; }
long[] arr = new long[n];
for (int v = 0; v < k; v++) arr[v] = v;
for (int i = (int) k; i < n; i++) arr[i] = k + 1;
for (int i = 0; i < n; i++) out.append(arr[i]).append(i + 1 < n ? ' ' : '\n');
```

Yahan `k` sirf suraksha ke liye `long` me padha gaya hai; check ke baad `k ≤ n ≤ 10^5`, to cast `(int) k` bilkul sahi hai.

## Code likho

Pehle sanity checks:

- Kya `-1` theek tab print hota hai jab `k > n`? `k ≥ n` nahi.
- Kya `k > n` wala check `k` par depend karne wale har loop se pehle aata hai?
- Kya `0, 1, ..., k - 1` sab print hote hain?
- Kya filler `k` ke alawa kuch hai, `k = 0` par bhi?
- Kya line theek `n` numbers lambi hai, `k = 0` aur `k = n` dono ke liye?

[[code-tabs]]

Saare 5 programs ek hi kaam karte hain. C version har number chalte-chalte tay karta hai: position `i` ko `i` milta hai agar `i < k`, warna `k + 1`. Python version `list(range(k)) + [k + 1] * (n - k)` banata hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain, requests `(4, 2)`, `(3, 5)`, `(3, 0)` aur `(2, 2)`.

[[visual:jersey-mex-dry-run]]

`(4, 2)` ko `0 1` aur 3 ke 2 fillers milte hain. `(3, 5)` ginti se mana ho jaata hai. `(3, 0)` me pehle rakhne ko kuch nahi aur 1 ke 3 fillers. `(2, 2)` theek `0 1` hai, koi bachi jagah nahi.

**Time complexity:** har request ke liye O(n), kul O(total of `n`): likhne ke liye zyada se zyada 10^5 numbers. `-1` wala check O(1) hai, `k = 10^9` ke liye bhi.

**Space complexity:** list ke liye O(n), ya chalte-chalte print karne par O(1).

**Checker kaise likhoge?**

1. Har request ke liye khud tay karo: jawab theek tab maujood hai jab `k ≤ n`.
2. Agar nahi, to agla token `-1` hona chahiye.
3. Agar haan, to theek `n` tokens padho; har ek 0 se `10^9` tak ka poora number ho.
4. Unhe ek set me daalo aur `m = 0, 1, 2, ...` chalo jab tak `m` set me na ho. Wo `m` MEX hai; use `k` ke barabar hona chahiye. Ye chaal zyada se zyada `n + 1` kadam leti hai, kyunki `n` numbers zyada se zyada `0..n - 1` dhak sakte hain.
5. Aakhir me extra tokens reject karo.

Hamara `checker.py` theek yahi karta hai. Brute force shayad `0 0 1 3` print kare jahan hum `0 1 3 3` print karte hain; dono paas hote hain.

Dilchasp observations:

- **MEX = "neeche ke sab maujood, ye wala gaayab".** Condition ko baantne se construction saaf ho jaati hai.
- **`-1` ka rule sirf ginti hai:** `k` alag values ko `k` players chahiye.
- **`k` se upar ke numbers MEX ko dikhte hi nahi.** Isiliye `k + 1` ek perfect filler hai.
- **Ek recipe `k = 0` aur `k = n` dono ko dhakti hai** bina special cases ke, kyunki filler is par depend nahi karta ki 0 maujood hai ya nahi.

Humne kaise test kiya:

- `k = 0` wale tests, akele aur ek saath 5000, 0 wala filler pakadte hain.
- `k = n` wale tests off-by-one `k ≥ n` rule pakadte hain.
- `1 ≤ k < n` wale tests filler `k` pakadte hain.
- `k = n + 1`, `k = n + 2` aur `10^9` tak ke `k` gaayab `-1` pakadte hain, aur check karte hain ki koi `k` baar loop na chalaaye.
- `k = 10^5` ya `99999` ke saath `n = 10^5` sabse lambi lines check karta hai.

Aam galtiyan:

- `k` se bharna.
- `k = 0` par 0 se bharna.
- `k = n` par `-1` print karna.
- Kabhi `-1` print na karna.
- `k > n` check karne se pehle `k` tak loop chalaana.
- `k = 0` ya `k = n` par `n` se kam ya zyada numbers print karna.

Is chapter ki related problems: `palindrome-from-letter-counts` (ek parity invariant `-1` tay karta hai), `zero-sum-distinct-values` (jod ki condition aur value range wali list), aur `coprime-seat-pairs` (gcd condition aur 1 fixed pair wale numbers ke pairs).

Interview follow-ups:

- **Agar saare numbers alag hone chahiye?** Tab `n - k` bache players ko `n - k` alag numbers chahiye jo na `k` hon na `k` se neeche: `k + 1, k + 2, ..., n` use karo. Ye ab bhi theek tab chalta hai jab `k ≤ n`.
- **Agar numbers zyada se zyada `k` hone chahiye?** Tab `k` ke alawa allowed filler sirf `k` se neeche ka number hai, jo kuch repeat karta hai: `k ≥ 1` par theek, `k = 0` par namumkin (har number ko 0 hona padega, jo mana hai), aur `k = n` ko ab bhi filler nahi chahiye.
- **Agar ek array mile aur MEX `k` tak pahunchne ke liye kam se kam elements badalne hon?** Gino ki `0..k - 1` me se kitne gaayab hain, aur `k` ki kitni copies hain. Har badlaav 1 gaayab number theek kar sakta hai ya `k` ki 1 copy hata sakta hai, aur ek badlaav dono ek saath kar sakta hai, to jawab 2 counts me se bada hai.
- **Agar har prefix ka MEX `k` hona chahiye?** Tab pehle element par hi `k` tak pahunchna padega, jo kadi seemaayein lagaata hai; chhote `n` haath se aazmao.
- **`0..n - 1` me se 1 number hata do to MEX kya hai?** Wahi hataaya hua number, jo gaayab number dhoondhne ka ek jaldi wala tareeka hai.

**Revision card:** `k > n` → `-1`; warna `0, 1, ..., k - 1` aur `k + 1` ki `n - k` copies; MEX matlab "neeche ke sab maujood, `k` gaayab"; `k = 0` aur `k = n` check karo.

**Construction ke liye pehle condition ko "hona chahiye" aur "nahi hona chahiye" me likho, gino ki "hona chahiye" wala hissa fit hota hai ya nahi, aur phir baaki ko kisi aisi cheez se bharo jo "nahi hona chahiye" wale hisse ko kabhi tod na sake.**
