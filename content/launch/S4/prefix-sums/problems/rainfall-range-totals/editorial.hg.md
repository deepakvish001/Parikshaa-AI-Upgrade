## Samasya

**`n` dinon ki baarish ke litre aur `q` sawaal `(l, r)` diye hain. Har sawaal ke liye din `l` se din `r` tak ke kul litre print karo, dono din shaamil.**

```
Input:
6 3
12 0 7 30 5 18
2 4
1 6
5 5

Output:
37
72
5
```

Din 2 se 4 me `0 + 7 + 30 = 37` litre aate hain. Saare 6 din `12 + 0 + 7 + 30 + 5 + 18 = 72` laate hain. Akela din 5 laata hai 5. Ye wahi kaam hai jo lesson ka worked example tha, isliye prefix array ka idea apne haath me pakka karne ke liye ye achhi jagah hai.

## Samasya samjho

Turant code par mat koodo. Abhi dheere aur dhyaan se padhna baad ki galat submission bachata hai.

Register numbers ki ek list hai, har din ka ek number. Sawaal **dinon ka ek hissa** batata hai: wo din `l` se shuru hota hai, din `r` par khatam hota hai, aur **dono sire shaamil hain**. Jawab us hisse ke numbers ka seedha jod hai. Kuch chunna nahi, kuch compare nahi karna: saara kaam ise jaldi aur bilkul sahi karne me hai.

Zaroori shabd:

- **Din 1 se number kiye gaye hain.** Din 1 doosri line ka pehla number hai. Sawaal `2 4` ka matlab din 2, 3 aur 4 ke numbers. Ye zaroori hai kyunki C++, Java aur Python me arrays index 0 se shuru hote hain.
- **Dono sire shaamil hain.** `5 5` 1 din ka hissa hai, khaali hissa nahi.
- **Sawaal bahut saare hain.** `10^5` tak, ek hi register par. Sawaalon ke beech register kabhi nahi badalta.
- **Totals bade hain.** `10^5` din tak, har din `10^9` litre tak.

Hal pata nahi, par dhaancha pata hai:

```
read n, q and the n daily litres
prepare something once
for each question (l, r): print the total of days l..r
```

Abhi hum nahi jaante ki "ek baar kuch taiyaar karo" kya hai. Par itna pata hai ki program ke 2 phase hain: ek sawaalon se pehle aur ek har sawaal ke liye. Yahi bantwara is chapter ki poori trick hai.

> **Note:** Interview me ek bhi line likhne se pehle neeche wale sawaal poochho. Har chhota jawab hal badal sakta hai. "Din 0-based hain ya 1-based?" aur "Total kitna bada ho sakta hai?" wo 2 sawaal hain jo is samasya ko tay karte hain.

### Input ke sawaal

- Kitne din? **1 se 10^5 tak.**
- Kya kisi din baarish nahi ho sakti? **Haan, `a_i` 0 ho sakta hai.**
- Kya value negative ho sakti hai? **Nahi, 0 se 10^9 tak.** Paani sirf andar aata hai.
- Kitne sawaal? **1 se 10^5 tak.**
- Kya hamesha `l ≤ r` hai? **Haan, aur `1 ≤ l ≤ r ≤ n`.** Koi sawaal register ke bahar nahi jaata.
- Kya 2 sawaal same ho sakte hain? **Haan.** Har ek ka jawab apni line par.

### Output ke sawaal

- Kitni lines? **Theek `q`, har sawaal ki ek, usi order me jisme wo aate hain.**
- Jawab kitna bada ho sakta hai? **`10^5 · 10^9 = 10^14` tak.** 32-bit `int` sirf 2147483647 tak rakhta hai, lagbhag `2.1 · 10^9`. To `10^9` litre ke 3 din hi use tod dete hain.
- Kya jawab 0 ho sakta hai? **Haan,** jab hisse ka har din sookha ho.

To jawab ko **64-bit** type chahiye: C++ me `long long`, Java me `long`. Python ka `int` zaroorat ke hisaab se badhta hai, aur JavaScript ka number `2^53` tak, lagbhag `9 · 10^15`, har integer bilkul sahi rakhta hai, jo `10^14` ko dhak leta hai.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch sawaalon ke jawab haath se nikaalte hain, har baar pehle din se shuru karke.

**Example 1:** `a = 12 0 7 30 5 18`, sawaal `2 4`, `1 6`, `5 5` → `37`, `72`, `5`.

**Kyun ye example?** Isme beech ka ek hissa (`2 4`), poora register (`1 6`) aur ek akela din (`5 5`) hai. Din 2 par 0 bhi hai, to wahan se shuru hone wala hissa check karta hai ki sookha din bhi ek asli din gina jaaye, 0 litre ke saath.

**Example 2:** `a = 10^9 10^9 10^9 10^9`, sawaal `1 4`, `2 4` → `4000000000`, `3000000000`.

**Kyun ye example?** Dono jawab 2147483647 se bade hain. Jo program apne totals `int` me rakhta hai wo yahan kachra print karta hai. Chhote examples ye bug kabhi nahi dikhate, isliye humne ise jaan-boojh kar sample me rakha hai.

**Example 3:** `a = 0 0 4`, sawaal `1 2`, `3 3`, `1 3` → `0`, `4`, `4`.

**Kyun ye example?** Pehla jawab 0 hai, to "baarish nahi" ko `0` print karna hai, khaali line nahi. Aur aakhri 2 jawab barabar hain jabki hisse alag hain, jo dikhata hai ki sookhe din jodne se kuch nahi badalta.

Chalo Example 1 haath se karte hain, jaise ek clerk karega. Sawaal `2 4` ke liye din 2 se shuru: `0`. Din 3 jodo: `0 + 7 = 7`. Din 4 jodo: `7 + 30 = 37`. `1 6` ke liye phir din 1 se shuru: `12`, phir `12 + 0 = 12`, `12 + 7 = 19`, `19 + 30 = 49`, `49 + 5 = 54`, `54 + 18 = 72`. `5 5` ke liye: `5`.

Doosre sawaal me kya hua, dekho. Raaste me humne `12, 12, 19, 49, 54, 72` nikaale. Ye din 1 se 1, 1 se 2, 1 se 3, aur aage ke totals hain. Humne inhe phenk diya. Agar ab koi kisan phir `2 4` poochhe, to clerk `0 + 7 + 30` phir se jodta hai. Har sawaal register ko shuru se chalta hai.

Observations:

- **Register nahi badalta.** Uske baare me jo bhi nikaalein, use har sawaal dobara use kar sakta hai.
- **"Din 1 se" wale totals banana aasan hai.** Har ek pichhla wala plus 1 din hai: `12`, phir `12 + 0`, phir `12 + 7`, aur aage. Har din 1 jod.
- **Koi bhi hissa aise 2 totals ka antar hai.** Din 2 se 4 matlab "din 1 se 4" minus "din 1 se 1": `49 - 12 = 37`. Ye wahi jawab hai jo humne haath se joda.

Aakhri observation hi asli insight hai. Chalo ise equation me rakhte hain. `pre[i]` ko din 1 se `i` tak ka total kaho. Tab

```
total(l..r) = (days 1..r) - (days 1..l-1) = pre[r] - pre[l - 1]
```

Din 1 se `l - 1` theek wo hissa hain jo "din 1 se `r`" me hisse se **pehle** aata hai. Unhe hatao, aur jo bachta hai wo din `l` se `r` hai.

### Brute force

Seedha tareeka wahi karta hai jo clerk ne kiya: har sawaal ke liye din `l` se `r` jodo.

```
for each question (l, r):
    total = 0
    for day = l to r: total += a[day]
    print total
```

Ye saaf taur par sahi hai: ye jawab ki definition hi hai, loop ki shakal me. Yahi `brute.py` hai jisse hum chhote tests check karte hain.

Ye kitna slow hai? Ek sawaal saare `n` din le sakta hai, to 1 sawaal `n` jod tak leta hai, aur `q` sawaal `n · q` tak. Limits par ye `10^5 · 10^5 = 10^10` jod hain. Judge machine C++ me ek second me kuch `10^8` seedhe kadam karti hai, Java me kam. To isme das-dus second lagenge, C++ ki 1 second aur Java ki 2 second ki limit se bahut zyada. Humne test kiya: Java me 10^5 din aur 8.5 · 10^4 sawaalon par, jinme har ek lagbhag poora register leta hai, ye lagbhag 6.5 second chala.

Tez jawab kis dabbe me hona chahiye? Input padhna hi `O(n + q)` leta hai, to usse behtar nahi kar sakte. Agar har sawaal `O(1)` me ho jaaye, to kul `O(n + q)` hoga, sabse achha mumkin. Har sawaal ka `O(log n)` jawab bhi pass ho jaata. Chalo `O(1)` ka nishana rakhte hain.

### Optimal

Prefix array ek baar banao, phir har sawaal ka jawab 1 ghatav se do.

**Step 1: `pre` banao.** `n + 1` size ka array banao. `pre[0] = 0` rakho, yaani ek bhi din ka total nahi. Phir `i` ko 1 se `n` tak chalao aur `pre[i] = pre[i - 1] + a[i]` rakho. Is loop ke baad `pre[i]` din 1 se `i` tak ka total hai.

**Step 2: jawab do.** Har sawaal `(l, r)` ke liye `pre[r] - pre[l - 1]` print karo.

Extra khaana `pre[0]` kyun? Din 1 se shuru hone wala sawaal dekho, jaise `1 6`. Formula ko `pre[l - 1] = pre[0]` chahiye. `pre[0] = 0` ke saath jawab `pre[6] - 0 = 72` hai, jo sahi hai. Is khaane ke bina `l = 1` ko special case chahiye hota: "agar `l` 1 hai to `pre[r]` print karo, warna `pre[r] - pre[l - 1]`". Khaali-prefix wala khaana special case hata deta hai. Isiliye array register se 1 lamba rakhte hain.

Chalo Example 1 ke liye `pre` index 0 se banate hain:

- `pre[0] = 0`.
- `pre[1] = pre[0] + a[1] = 0 + 12 = 12`.
- `pre[2] = pre[1] + a[2] = 12 + 0 = 12`.
- `pre[3] = pre[2] + a[3] = 12 + 7 = 19`.
- `pre[4] = pre[3] + a[4] = 19 + 30 = 49`.
- `pre[5] = pre[4] + a[5] = 49 + 5 = 54`.
- `pre[6] = pre[5] + a[6] = 54 + 18 = 72`.

To `pre = 0 12 12 19 49 54 72`. Ab sawaal:

- `2 4`: `pre[4] - pre[1] = 49 - 12 = 37`. ✓
- `1 6`: `pre[6] - pre[0] = 72 - 0 = 72`. ✓
- `5 5`: `pre[5] - pre[4] = 54 - 49 = 5`. ✓

Sanity check ke liye, aakhri value `pre[6] = 72` poore register ke total ke barabar honi chahiye, aur hai. Ek aur check: `pre` kabhi neeche nahi jaata, kyunki kisi din negative baarish nahi hoti. Agar tumhara `pre` print karne par neeche jaata dikhe, to kuch overflow hua hai.

**Ye sahi kyun hai?** Loop se, `pre[i]` `a[1] + a[2] + ... + a[i]` ka jod hai, aur `pre[0]` khaali jod hai. `1 ≤ l ≤ r` ke liye, `pre[r]` hai `a[1] + ... + a[l - 1] + a[l] + ... + a[r]`, aur `pre[l - 1]` hai `a[1] + ... + a[l - 1]`. Ghatao, aur pehla hissa kat jaata hai. Jo bachta hai wo `a[l] + ... + a[r]` hai, yaani jawab.

Ab 64-bit wala hissa. Example 2 me `pre = 0, 10^9, 2 · 10^9, 3 · 10^9, 4 · 10^9`. `pre[3] = 3000000000` hi `int` me nahi aata. Java me `int` chupchaap ghoom jaata hai: `2000000000 + 1000000000` ban jaata hai `-1294967296`. C++ me signed overflow **undefined behaviour** hai, yaani compiler maan sakta hai ki ye kabhi nahi hota aur program kuch bhi print kar sakta hai. Dono tarah jawab galat hai. `long long` ya `long` ke saath sabse bada prefix `10^14` hai, 64-bit ki limit, lagbhag `9.2 · 10^18`, se bahut neeche.

> **Note:** Sirf jawab ko 64-bit banana kaafi nahi. `int` array ke saath `long long total = pre[r] - pre[l - 1];` ab bhi `pre[r] - pre[l - 1]` ko `int` me nikaalta hai, aur `pre` ke andar overflow pehle hi ho chuka hai. Array khud 64-bit hona chahiye.

Ab lalchaane wale galat raaste.

Pehla galat raasta off-by-one `pre[r] - pre[l]` hai. Ye symmetric aur saaf dikhta hai. **Lekin ye galat jawab hai!** Sawaal `2 4` par ye `pre[4] - pre[2] = 49 - 12 = 37` deta hai. Ye sirf kismat se sahi hai, kyunki din 2 par 0 litre the. `5 5` par ye 5 ki jagah `pre[5] - pre[5] = 0` deta hai. `pre[r] - pre[l]` din `l + 1` se `r` ka total hai: ye din `l` chhod deta hai. Auzaar ke thaile ke liye seekh: **`pre[k]` pehle `k` dinon ka total hai, to din `l` rakhne ke liye usse pehle wale dinon ka total ghatao, yaani pehle `l - 1` din.** Hamare tests me aise hisse hain jahan saari baarish din `l` par hai, to din `l` chhodne par 0 aata hai aur galti turant pakdi jaati hai.

Doosra galat raasta hai `pre` ko `int` me rakhna kyunki "har din `int` me aata hai". Har din aata hai. Jod nahi aate. Sample 2 ise pakadta hai.

Teesra galat raasta hai prefix array chhod kar har sawaal par loop chalana, "kyunki har sawaal aasan hai". Har ek aasan hai. `10^5` sawaal, har ek `10^5` din par, aasan nahi.

**C++: banao aur jawab do.**

```cpp
vector<long long> a(n + 1, 0), pre(n + 1, 0);
for (int i = 1; i <= n; i++) cin >> a[i];
for (int i = 1; i <= n; i++) {
    pre[i] = pre[i - 1] + a[i];
}
for (int k = 0; k < q; k++) {
    int l, r;
    cin >> l >> r;
    long long total = pre[r] - pre[l - 1];
    out += to_string(total);
    out += '\n';
}
```

`a` aur `pre` dono `vector<long long>` hain, to har jod 64-bit hai. `a` ka index 0 use nahi hota, jisse din `i` bina shift kiye `a[i]` ban jaata hai. Jawab 1 string me ikattha karke ek baar print hote hain, kyunki `10^5` lines ek-ek karke `endl` ke saath print karna har baar flush karta hai aur slow hai.

**Java: wahi steps.**

```java
long[] a = new long[n + 1];
long[] pre = new long[n + 1];
for (int i = 1; i <= n; i++) a[i] = in.nextLong();
for (int i = 1; i <= n; i++) {
    pre[i] = pre[i - 1] + a[i];
}
StringBuilder out = new StringBuilder();
for (int k = 0; k < q; k++) {
    int l = in.nextInt(), r = in.nextInt();
    long total = pre[r] - pre[l - 1];
    out.append(total).append('\n');
}
System.out.print(out);
```

Java me naya `long[]` zero se bhara hota hai, to `pre[0] = 0` muft me milta hai. `l` aur `r` `int` hi rehte hain: ye indexes hain, zyada se zyada `10^5`. Sirf litre aur totals ko `long` chahiye. Input chhoti `In` class se padha jaata hai (`BufferedReader` ke saath `StringTokenizer`), kyunki `3 · 10^5` numbers ke liye `Scanner` bahut slow hai.

## Code likho

Agar plan saaf hai, to code chhota hai. Ye samasya tumhe khaali file deti hai, to har line tum khud likhte ho: padhna, banana, jawab dena, print karna. Pehle sanity checks:

- Kya `pre` ka size `n + 1` hai, `pre[0] = 0` ke saath?
- Kya build loop `i` ko 1 se `n` tak chalata hai, dono shaamil, aur `pre[i - 1]` use karta hai?
- Kya jawab `pre[r] - pre[l - 1]` hai, `pre[r] - pre[l]` nahi?
- Kya `pre` aur values 64-bit hain, sirf aakhri jawab nahi?
- Kya har sawaal ki 1 output line hai, input ke order me?
- Kya input tez padha jaata hai aur output aakhir me ek baar print hota hai?

[[code-tabs]]

5 references wahi 2 phase follow karte hain. Python wala `sys.stdin.buffer.read().split()` se saare tokens ek saath padhta hai, jo `input()` ko `10^5` baar bulaane se bahut tez hai. C wala `%lld` ke saath `scanf` aur `printf` use karta hai. JavaScript wala seedhe numbers use karta hai, jo `10^14` bilkul sahi rakhte hain.

> **Note:** Dekho code kitna chhota hai. Asli kaam ye dekhna tha ki ek hissa din 1 se 2 totals ka antar hai. Ye dikh gaya, to program 2 loops ka hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain. Hum dekhenge `pre` har kadam par 1 din aage bharta hai, phir har sawaal 1 ghatav se hal hota hai.

[[visual:rain-prefix-dry-run]]

Build se `pre = 0 12 12 19 49 54 72` milta hai. Phir har sawaal 1 kadam leta hai: `49 - 12 = 37`, `72 - 0 = 72` aur `54 - 49 = 5`. Output `37`, `72`, `5` hai.

**Time complexity:** build `n` dinon par 1 pass hai, aur har sawaal 1 ghatav, to kul `O(n + q)`. Limits par ye lagbhag `2 · 10^5` kadam hain, brute force ke `10^10` ke muqable.

**Space complexity:** `pre` array (aur register) ke liye `O(n)`. Jawab print hote hain, kisi aisi cheez me jama nahi hote jo output se tez badhe.

Dilchasp observations:

- **Ek baar precompute, kai baar jawab.** Jab data tay ho aur sawaal bahut hon, to kaam sawaalon se bahar le jaao. Yahan har sawaal ki keemat `n` se 1 ho gayi.
- **Khaali prefix ek asli value hai.** `pre[0] = 0` ek bhi din ka total nahi hai. Ise rakhne se `l = 1` ka special case hat jaata hai.
- **Ghatav jod ko undo karta hai.** Prefix sum jod ke liye isliye chalta hai kyunki hum ghata sakte hain. Yahi idea counts aur XOR ke liye bhi chalta hai, jo is chapter ki agli problems me milega. Ye maximum ke liye **nahi** chalta, kyunki maximum ko "ghata" nahi sakte.
- **Array ka type maayne rakhta hai, sirf jawab ka nahi.** Overflow `pre` ke andar hota hai, print se bahut pehle.
- **Yahan `pre` kabhi ghatta nahi.** Debug karte waqt ye ek tez self-check hai: neeche jaata prefix matlab overflow ya bug.

Humne kaise test kiya:

- Brute force ne, din-ba-din jod kar, har chhota test check kiya.
- Sample 2 aur 2 boundary tests, `2 · 10^9` aur `3 · 10^9` ke totals ke saath, `int` limit ke dono taraf baithte hain.
- Aise hisse jinki saari baarish din `l` par hai, `pre[r] - pre[l]` ko pakadte hain.
- Din 1 se shuru hone wale sawaal `pre[0]` check karte hain, aur din `n` par khatam hone wale aakhri khaana.
- Har value `10^9` ke paas aur poore register wale sawaalon wale tests sabse bade totals dete hain, lagbhag `5 · 10^13`.
- 10^5 din aur 8.5 · 10^4 sawaal, jinme har ek lagbhag har din leta hai, har-sawaal-loop ka time khatam kar dete hain.

Aam galtiyan:

- `pre[r] - pre[l]` likhna aur din `l` kho dena.
- `int` prefix array, ya build loop ke andar `int` accumulator.
- `pre` ko size `n` ka banana aur phir `pre[n]` ya `pre[-1]` padhna.
- Bina plan ke 0-based arrays ko 1-based sawaalon ke saath milana. Yahan sabse seedha plan hai din `i` ko index `i` par rakhna aur index 0 khaali chhodna.
- C++ me `endl` ya Java me har line par `System.out.println` se print karna, jo sahi hal ko bhi slow kar sakta hai.

Is chapter ki related problems: `over-runs-zero-based` (wahi idea 0-based sawaalon ke saath, jahan formula badalna padta hai) aur `even-readings-in-range` (values ki jagah counts ka prefix). `best-k-day-stretch` `k` dinon ki har window compare karne ke liye wahi `pre` use karta hai.

Interview follow-ups:

- **Agar sawaal 0-based din use karein to?** Tab hissa `[l, r]` usi `pre` ke saath `pre[r + 1] - pre[l]` hai. Pehle `pre[i]` ka matlab tay karo, formula apne aap aata hai.
- **Agar kuch dinon ki value negative ho sakti, jaise paani nikaala gaya?** Formula nahi badalta. Par `pre` ab kabhi-na-ghatne wala nahi rehta, aur sabse chhota prefix bhi bada aur negative ho sakta hai, to 64-bit ab bhi chahiye.
- **Agar panchayat sawaalon ke beech kisi din ko sudhaare?** Ek badlaav `pre` ko `O(n)` me dobara banane par majboor karega. Bahut updates ke liye Fenwick tree ya segment tree chahiye, jo dono kaam `O(log n)` me karte hain. Ye aage ke stage me aata hai.
- **Agar hisse ki average baarish chahiye?** Wo `(pre[r] - pre[l - 1]) / (r - l + 1)` hai. Division floating point me karo, ya agar bilkul sahi chahiye to fraction rakho.
- **Agar register memory ke liye bahut bada ho?** Use ek baar padho, `pre` banao, aur `a` chhod sakte ho: sawaalon ko sirf `pre` chahiye.

**Revision card:** `pre[0] = 0`, `pre[i] = pre[i - 1] + a[i]`; hissa `l..r` (1-based) hai `pre[r] - pre[l - 1]`; `O(n + q)`; `pre` ko `long long` / `long` me rakho; jaal hain `pre[r] - pre[l]` aur `int` prefix.

**Jab bahut saare sawaal ek hi tay list ke baare me poochhein, to jodna ek baar karo: koi bhi hissa shuru se 2 totals ka antar bhar hai.**
