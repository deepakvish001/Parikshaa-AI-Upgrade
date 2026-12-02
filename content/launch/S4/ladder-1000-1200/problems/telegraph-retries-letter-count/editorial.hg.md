## Samasya

**`n` letters ka ek word `s` `m` baar sirf `p[i]` letters tak type hota hai, aur phir 1 baar poora. 26 letters me se har ek ke liye gino ki wo kul kitni baar type hua.**

```
Input:
1
5 2
train
2 4

Output:
2 0 0 0 0 0 0 0 2 0 0 0 0 1 0 0 0 3 0 3 0 0 0 0 0 0
```

Station master `tr` tap karte hain, phir `trai`, phir poora `train`. To `t` aur `r` 3 baar tap hote hain, `a` aur `i` 2 baar, aur `n` 1 baar. 26 numbers `a, b, c, ..., z` ke counts isi order me hain: `a` 1st number hai (2), `i` 9th (2), `n` 14th (1), `r` 18th (3) aur `t` 20th (3).

## Samasya samjho

Turant code par mat koodo. Pehle dekhte hain ki 1 try asal me kya tap karti hai.

Har try pehle letter se shuru hoti hai. `p[i] = 4` wali fail try word ke letters 1, 2, 3 aur 4 tap karti hai, phir ruk jaati hai. Aakhri try letters 1 se `n` tap karti hai. To **har try word ka ek prefix tap karti hai**: pehle `p[i]` letters, ya saare `n`.

Ab wo details jo output tay karti hain:

- **Aakhri, poori try hamesha hoti hai.** Chahe pehle `m` fail tries aayi hon, end me word ek baar poora tap hota hai.
- **`p[i]` letters ginta hai, aur wo sahi tap hote hain.** `p[i] = 2` wali try 2 letters tap karti hai, 1 nahi aur 3 nahi.
- **Word ke andar letters dohraate hain.** `banana` me letter `a` positions 2, 4 aur 6 par hai, to uska total un 3 positions ka jod hai.
- **Hum saare 26 counts print karte hain,** jo letters word me nahi unke liye 0.
- **`t` messages hain.** Har message ke liye counts 0 se dobara shuru hote hain.

Hal ka dhaancha, hal jaanne se pehle:

```
read the message -> for every position k: how many tries tap it? -> add that to the letter at k -> print 26 counts
```

> **Note:** Jab bahut saare operations har ek array ka ek **prefix** (ya koi range) cover karein, to operations ko follow karna band karo. Ulta sawaal poocho: 1 position ke liye, kitne operations use cover karte hain? Jawab aksar 1 running count hota hai.

### Input ke baare me sawaal

- Word kitna lamba hai? **2 se 2 · 10^5 letters tak,** aur saare messages ka jod zyada se zyada 2 · 10^5.
- Kitni fail tries? **1 se 2 · 10^5 tak,** jod par wahi limit.
- `p[i]` kya hai? **1 se `n - 1` tak.** Fail try kam se kam 1 letter tap karti hai aur kabhi poora word nahi.
- Kya 2 tries ek hi jagah ruk sakti hain? **Haan,** aur dono ginti hain.

### Output ke baare me sawaal

- Count kitna bada ho sakta hai? **`(m + 1) · n` tak,** 1 letter ke word ke liye lagbhag `2 · 10^5 · 2 · 10^5 = 4 · 10^10`. Ye `2^31 - 1` se zyada hai, to totals ko 64 bits chahiye: C++ me `long long`, Java me `long`.
- Har message ke kitne numbers? **Hamesha 26,** 1 line par, spaces se alag.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Statement kisi auzaar ka naam nahi leta. Clue har try ke shape me hai: **wo hamesha letter 1 se shuru hoti hai** aur `p[i]` letters ke baad rukti hai. Bahut saare prefixes, aur sawaal ki har position kitni baar use hoti hai. "Position `k` tak kitne prefixes pahunchte hain?" poochna poori kahani ko word ke end se 1 running count bana deta hai, jo is stage ki prefix sum (ya difference array) aadat hai, ulti taraf se padhi hui.

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `train` stops `2 4` ke saath → `t 3, r 3, a 2, i 2, n 1`.

**Kyun ye example?** 2 fail tries alag jagah rukti hain, to counts seedhiyan banate hain: word ke saath 3, 3, 2, 2, 1. Ye ye bhi dikhata hai ki aakhri letter sirf final try se tap hota hai.

**Example 2:** `aaaa` stops `1 1 3` ke saath, phir `zyx` stop `2` ke saath → `a 9`, phir `x 1, y 2, z 2`.

**Kyun ye example?** 2 tries ek hi jagah rukti hain, aur word 1 dohraaya hua letter hai, to saare position counts `a` par girte hain. Isme 2 messages bhi hain, to counts dobara shuru hone chahiye.

**Example 3:** `banana` stops `5 5 1 2` ke saath → `a 8, b 5, n 6`.

**Kyun ye example?** Stops sorted nahi hain, aur same letter alag counts wali kai positions par hai. `a` positions 2, 4 aur 6 se 4, 3 aur 1 jama karta hai.

Chalo Example 1 par index 0 se shuru karke har position haath se ginte hain. Kahani me positions 1-based hain.

- Position 1 (`t`): `p = 2` wali try ispar pahunchti hai, `p = 4` wali pahunchti hai, aur final try pahunchti hai. 3 taps.
- Position 2 (`r`): `p = 2` ispar pahunchti hai (ye 2nd letter hai, abhi andar), `p = 4` bhi, aur final try. 3 taps.
- Position 3 (`a`): `p = 2` isse pehle ruk jaati hai. `p = 4` aur final try pahunchti hain. 2 taps.
- Position 4 (`i`): `p = 4` pahunchti hai, aur final try. 2 taps.
- Position 5 (`n`): sirf final try. 1 tap.

Observations:

- **Position `k` final try se aur har us fail try se tap hota hai jiska `p[i] ≥ k`.** Yahi poora niyam hai.
- **`k` badhne par count sirf ghat sakta hai.** Jo try position 5 tak pahunchti hai wo positions 1 se 4 tak bhi pahunchti hai.
- **Letter ka total uski positions ke counts ka jod hai.** Hume kabhi jaanne ki zaroorat nahi ki kis try ne kya tap kiya.

### Brute force

Seedha tareeka har try ko dobara chalata hai.

```
total[a..z] = 0
for each try length L in p[1], ..., p[m], n:
    for k = 1 to L:
        total[s[k]] += 1
print total
```

Ye saaf taur par sahi hai: ye theek wahi karta hai jo station master karte hain. Kitna dheema hai? Iska kaam taps ki ginti hai, `p[1] + ... + p[m] + n`. Agar har try `n - 1` par ruke, to ye lagbhag `m · n` hai. Hamare sabse bade tests me `n = 2 · 10^5` aur `m = 8 · 10^4` hai aur har stop end ke paas, to lagbhag **1.6 · 10^10 taps**. C++ me bhi ye kai seconds hain. Chhote tests par ye perfect checker hai, aur yahi hamara `brute.py` hai.

> **Note:** "Jo hota hai use dobara chalao" kisi bhi story problem ka pehla idea hai, aur badhiya checker hai. Par pehle kul kaam ka andaaza lagao: yahan ye saare `p[i]` ka jod hai, `n + m` nahi. Lambaiyon ka jod wo chhupa guna hai jo simulation ko dheema banata hai.

### Optimal

Niyam ko numbers me badlo. Maan lo `stop[k]` un fail tries ki ginti hai jinka `p[i] = k` theek hai. Tab `p[i] ≥ k` wali fail tries ki ginti hai

```
stop[k] + stop[k + 1] + ... + stop[n - 1]
```

Ye `stop` ka **suffix sum** hai. Agar hum `k` ko `n` se 1 tak neeche chalaayein aur running sum rakhein, to har kadam 1 number jodta hai. Final try ke liye running sum 1 se shuru karo:

```
stop[p[i]] += 1 for every failed try
run = 1                      // the final try reaches every position
for k = n down to 1:
    run += stop[k]           // tries that stop exactly at k start to count here
    total[s[k]] += run       // position k is tapped run times
```

Isi cheez ko dekhne ka ek aur tareeka hai, chapter "2D prefix sums and difference arrays" ka **difference array**. Jo try positions 1 se `p` tak tap karti hai wo poori range me 1 jodti hai. Difference array me ye position 1 par `+1` aur position `p + 1` par `-1` hai. Phir left se jodne par har position ki ginti milti hai. Hamara right se chalna wahi jod hai, bas doosre sire se padha hua: saare `+1` position 1 par hain, to "ends" ko right se jama karna aasaan hai.

Chalo Example 1 chalaate hain. Stops 2 aur 4 hain, to `stop[2] = 1` aur `stop[4] = 1`, aur baaki har `stop` 0 hai.

```
k:          5   4   3   2   1
letter:     n   i   a   r   t
stop[k]:    0   1   0   1   0
run:        1   2   2   3   3
```

To `n` ko 1 milta hai, `i` ko 2, `a` ko 2, `r` ko 3 aur `t` ko 3. Yahi haath wale counts hain.

Example 3 letters ka judna dikhata hai. `banana` stops `5 5 1 2` ke saath: `stop[5] = 2`, `stop[2] = 1`, `stop[1] = 1`. `k = 6` se chalte hue: run 1 (`a`), 3 (`n`), 3 (`a`), 3 (`n`), 4 (`a`), 5 (`b`) hai. To `a = 1 + 3 + 4 = 8`, `n = 3 + 3 = 6`, `b = 5`.

Kisi bhi output ka ek jaldi self-check: 26 numbers ka jod taps ki kul ginti, `p[1] + ... + p[m] + n`, hona chahiye. Example 1 ke liye ye `2 + 4 + 5 = 11` hai, aur sach me `2 + 2 + 1 + 3 + 3 = 11`. Example 3 ke liye ye `5 + 5 + 1 + 2 + 6 = 19` hai, aur `8 + 5 + 6 = 19`. Is check ka kharcha O(m) hai, aur ye bhooli hui final try (jod `n` kam aata hai) aur `p[i] - 1` wali chook (jod `m` kam aata hai) dono pakadta hai.

**Ye sahi kyun hai?** Niyam se, position `k` `1 + #{i : p[i] ≥ k}` baar tap hota hai. Jab walk `k` par hai, `run` `1 + stop[n] + stop[n - 1] + ... + stop[k]` ke barabar hai, jo theek wahi number hai, kyunki `stop` tries ko unke exact stop se ginta hai. Position `k` ka har tap letter `s[k]` ka tap hai, to har `k` ke liye `run` ko `total[s[k]]` me jodne se har letter ka total milta hai.

Ab lalchaane wale galat mod.

Pehla hai final try bhoolna aur `run` 0 se shuru karna. Example 1 par ye `t 2, r 2, a 1, i 1, n 0` print karta hai. **Par ye galat jawab deta hai!** Statement kehta hai ki end me poora word ek baar tap hota hai. Seekh: ginne se pehle kahani ka har event likh lo, aakhri wala bhi, jise padhte hue chhod dena aasaan hai kyunki input me uska koi number nahi.

Doosra `p[i]` ke matlab par off-by-one hai. Agar tum sochte ho "line letter `p[i]` par toot-ti hai, to letter `p[i]` tap nahi hota", to try ko `p[i] - 1` ke naam file karte ho. Example 1 par tab letter `r` (position 2) `p = 2` wali try kho deta hai, aur `i` (position 4) `p = 4` wali. Statement kehta hai ki pehle `p[i]` letters sahi tap hote hain, to position `p[i]` andar hai. Ise `p = 1` par check karo: try theek 1 letter tap karti hai.

Teesra `int` totals hai. Har `stop` value aur har `run` `int` me aata hai, kyunki `run ≤ m + 1`. Par letter ka total aisi `n` tak values ka jod hai. 1 letter ki 2 · 10^5 copies wale word par 8 · 10^4 tries ke saath, har try `n - 1` par rukte hue, total lagbhag 1.6 · 10^10 hai. 32 bits me ye ghoom jaata hai.

**C++: stops gino, end se chalo, 64-bit totals.**

```cpp
int n, m;
string s;
cin >> n >> m >> s;
vector<int> stop(n + 1, 0);
for (int i = 0; i < m; i++) {
    int k;
    cin >> k;
    stop[k] += 1;
}
vector<long long> total(26, 0);
long long run = 1;
for (int k = n; k >= 1; k--) {
    run += stop[k];
    total[s[k - 1] - 'a'] += run;
}
```

`stop` me `n + 1` dabbe hain taaki `p[i] ≤ n - 1` ke liye `stop[p[i]]` hamesha sahi ho. String 0-based hai, to position `k` `s[k - 1]` hai. `s[k - 1] - 'a'` letter ko uske index 0 se 25 me badalta hai.

**Java: wahi, `long` totals ke saath.**

```java
int n = in.nextInt(), m = in.nextInt();
String s = in.next();
int[] stop = new int[n + 1];
for (int i = 0; i < m; i++) stop[in.nextInt()] += 1;
long[] total = new long[26];
long run = 1;
for (int k = n; k >= 1; k--) {
    run += stop[k];
    total[s.charAt(k - 1) - 'a'] += run;
}
for (int c = 0; c < 26; c++) out.append(total[c]).append(c == 25 ? '\n' : ' ');
```

Arrays messages wale loop ke andar bante hain, to har message zeros se shuru hota hai.

## Code likho

Agar niyam "1 + `p[i] ≥ k` wali tries" saaf hai, to ye hissa chhota hai. Pehle sanity checks:

- Kya `run` final try ke liye 1 se shuru hota hai?
- Kya har fail try `stop[p[i]]` par filed hai, `p[i] - 1` ya `p[i] + 1` par nahi?
- Kya walk `k = n` se `k = 1` tak neeche jaata hai, `run` use karne se pehle `stop[k]` jodkar?
- Kya 26 totals 64-bit hain, aur har message ke liye naye?
- Kya tum har message ke theek 26 numbers 1 line par print karte ho?
- Kya har sample ke 26 numbers ka jod `p[1] + ... + p[m] + n` hai?

[[code-tabs]]

Saare 5 programs 1 pass me stops ginte hain aur phir word par end se ek baar chalte hain. C++, Java aur C totals 64-bit integers me rakhte hain; JavaScript numbers 2^53, lagbhag 9 · 10^15, tak exact hain, 4 · 10^10 se bahut upar. C har message ke liye naya banane ki jagah apne `stop` array ke pehle `n + 1` dabbe saaf karta hai.

## Jaancho aur seekho

Chalo Example 1 par code chalaate hain aur dekhte hain ki 2 stops kaise girte hain aur running count word ke end se kaise chadhta hai.

[[visual:taps-dry-run]]

`stop[2]` aur `stop[4]` 1 ban jaate hain. Position 5 se wapas chalte hue `run` 1, 2, 2, 3, 3 hai, aur har value us position ke letter ko jaati hai.

**Time complexity:** har message ke liye O(n + m), to poori file ke liye O(4 · 10^5): stops par 1 pass aur word par 1 pass, plus print karne ke 26 numbers. Dobara chalana saare `p[i]` ka jod hai, lagbhag 1.6 · 10^10 tak.

**Space complexity:** `stop` ke liye O(n), plus 26 totals.

Dilchasp observations:

- **Shuru se shuru hone wala har operation ek prefix hai.** Prefixes ke liye, "kitne `k` ko cover karte hain" unke ends ka suffix count hai.
- **Yahan difference array aur suffix sum ek hi auzaar hain.** Har range ka `+1` position 1 par hai, to sirf ends maayne rakhte hain.
- **Pehle har position ki ginti, phir value se group.** Pehle har position gino, phir har position ki ginti uske letter me jodo. Yahi 2 kadam "sentence ka har word kitni baar padha gaya" bhi hal karte hain.
- **Kahani ek bina number wala event chhupati hai.** Final try text me hai, input me nahi.

Humne kaise test kiya:

- Dobara chalaane wale brute force ne har chhota test check kiya.
- Aisi tries jo sab letter 1 ke baad rukti hain, aur aisi jo sab aakhri letter se theek pehle rukti hain.
- 1 dohraaye letter ke words, har letter ek baar wale words, aur aise words jahan letters kai positions par dohraate hain.
- 1 file me kai messages, un counts ke khilaaf jo clear nahi hote.
- `a` ki 2 · 10^5 copies ka word, `n - 1` par rukne wali 8 · 10^4 tries ke saath: lagbhag 1.6 · 10^10 taps, jo `int` totals aur replay dono ko tod deta hai.

Common mistakes:

- Final poori try bhoolna (`run` 0 se shuru): kahani ka **misread**.
- Try ko `p[i] - 1` ke naam file karna: stage ki galti **off-by-one in a window**, yahan prefix ke end par.
- `int` totals: stage ki galti **overflow**, jo wajah hai ki constraints "64-bit type use karo" kehte hain. Ye classic `(long) a * b` parivaar bhi hai: factors aate hain, result nahi.
- Har try dobara chalana: sahi, par kaam saare `p[i]` ka jod hai. Chapter "2D prefix sums and difference arrays" ne fix sikhaaya: ranges ko marks ki tarah jodo aur ek baar sum karo.
- Messages ke beech counts reset na karna.

Is ladder ke related problems: `same-house-neighbour-queries` (ek running count kai sawaalon ka jawab deta hai), `price-orders-in-bulletins` (difference arrays par difference array), aur `mela-drone-x-view` (ek baar gino, har position ke liye dobara use karo).

Interview follow-ups:

- **Agar fail try kahin se bhi shuru ho sake, letters `l[i]` se `r[i]` tap karke?** Tab har try range hai, prefix nahi. Poora difference array use karo: `l[i]` par `+1`, `r[i] + 1` par `-1`, aur left se prefix sum har position ki ginti deta hai.
- **Agar hume sirf taps ki kul ginti chahiye, har letter ki nahi?** Wo `p[1] + ... + p[m] + n` hai, O(m) me 1 jod, bina kisi array ke.
- **Agar sawaal tries ke baad aayein: "positions `x..y` me letter `c` ke kitne taps?"** 26 per-position counts ko tap counts ke 26 prefix arrays ki tarah banao, aur har sawaal ka jawab 1 ghataav se do.
- **Agar word bahut lamba ho (10^9 letters, dohraaye letters ke blocks ki tarah diya) par stops kam hon?** Stops sort karo, blocks aur stops ko saath chalao, aur har letter dekhne ki jagah block ki lambai ko current `run` se guna karo.

- **Agar har letter ki jagah har position ki ginti print karni ho?** Right se walk ke dauraan har position par `run` likh lo, phir unhe left se right print karo; letter table ki zaroorat nahi.

**Revision card:** har try ek prefix hai; position `k` `1 + #{p[i] ≥ k}` baar tap hota hai; `stop[p[i]] += 1`, phir `run = 1`, `k = n..1` chalao, `run += stop[k]`, `total[s[k]] += run`; 64-bit; O(n + m).

**Jab har operation shuru se shuru ho, to unhe dobara chalana band karo: gino wo kahan khatam hote hain, un ginti ko door ke sire se jodo, aur har position jaan leti hai ki kitne operations us tak pahunche.**
