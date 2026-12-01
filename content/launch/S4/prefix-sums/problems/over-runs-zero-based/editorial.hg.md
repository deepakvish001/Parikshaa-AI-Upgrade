## Samasya

**`n` overs ke runs ek 0-based list `runs` me hain aur `q` sawaal `(l, r)` bhi 0-based hain. Har sawaal ke liye `runs[l] + ... + runs[r]` print karo, dono sire shaamil.**

```
Input:
5 3
4 0 12 6 1
0 2
1 3
4 4

Output:
16
18
1
```

Over 0 se 2 hain `4 + 0 + 12 = 16`. Over 1 se 3 hain `0 + 12 + 6 = 18`. Over 4 aakhri over hai, 1 run ke saath. Idea lesson wala prefix sum hi hai. Jaal sirf indexes me hai, aur wahi jaal is samasya ka poora maqsad hai.

## Samasya samjho

Turant code par mat koodo. Ye samasya pichhli jaisi dikhti hai, aur isiliye isme galti karna aasan hai. Statement aise padho jaise tumne prefix sum kabhi dekha hi na ho.

List `runs` me `n` numbers hain. Pehla `runs[0]` hai, `runs[1]` nahi. Sawaal **isi list** ke 2 indexes deta hai, to `l = 0` matlab pehla over aur `r = n - 1` matlab aakhri. Dono sire shaamil hain: sawaal `4 4` 1 over hai, `runs[4]`.

To wo 3 baatein jo sab tay karti hain:

- **List 0-based hai.** Over `i` hai `runs[i]`, `i` 0 se `n - 1` tak.
- **Sawaal bhi 0-based hain.** `l` aur `r` list me positions hain, 1 se shuru hone wale "din number" nahi.
- **`r` shaamil hai.** Hissa hai `runs[l], runs[l + 1], ..., runs[r]`. Ye `r - l + 1` overs hain.

Hal ka dhaancha:

```
read n, q and runs[0..n-1]
build a prefix array once
for each question (l, r): print runs[l] + ... + runs[r]
```

Lesson ki recipe thi "`pre[r] - pre[l - 1]`, din 1 se number kiye hue". Agar bina soche copy karein, to `l = 0` par ye aisa khaana padhegi jo hai hi nahi, aur baaki har `l` par galat overs jodegi. Kuch bhi banane se pehle humein tay karna hai ki 0-based duniya me **`pre[k]` ka matlab kya hai**.

> **Note:** "0-based hai ya 1-based, aur kya end shaamil hai?" statement ki kisi bhi range ke baare me pehle 2 sawaal hain. Jawab formula ke bagal me likho. Zyaadatar range bugs idea me nahi hote, sirf in 2 jawaabon me hote hain.

### Input ke sawaal

- Kitne overs? **1 se 10^5 tak.**
- Ek over me kitne runs? **0 se 36 tak.** 0 maiden over hai. 36 matlab 6 chhakke.
- Kya `l` 0 ho sakta hai? **Haan.** Asal me ye sabse aam sawaal hai: "season ki shuruaat se".
- Kya `r` `n - 1` ho sakta hai? **Haan,** aakhri over.
- Kya `l = r` ho sakta hai? **Haan,** ek akela over.
- Kya hamesha `l ≤ r` hai? **Haan,** `0 ≤ l ≤ r ≤ n - 1`.

### Output ke sawaal

- Kitni lines? **Theek `q`, sawaalon ke order me.**
- Total kitna bada ho sakta hai? **Zyada se zyada `36 · 10^5 = 3.6 · 10^6`.** Ye 32-bit `int` me aaram se aata hai, jo 2147483647 tak jaata hai. Hamare references phir bhi prefix array ke liye 64-bit use karte hain, kyunki isme kuch kharch nahi aur aadat bani rehti hai.
- Kya total 0 ho sakta hai? **Haan,** jab hisse ka har over maiden ho.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch sawaalon ke jawab haath se nikaalte hain, har number ke bagal me uska index likh kar.

**Example 1:** `runs = 4 0 12 6 1` (index 0 se 4), sawaal `0 2`, `1 3`, `4 4` → `16`, `18`, `1`.

**Kyun ye example?** Isme ek sawaal index 0 se shuru hota hai, ek beech me hai, aur ek sirf aakhri over hai. Yahi 3 jagah hain jahan index ki galtiyan dikhti hain: shuru, andar, aur end.

**Example 2:** `runs = 1 2 3 4 5 6`, sawaal `0 5`, `0 0`, `2 5` → `21`, `1`, `18`.

**Kyun ye example?** `0 5` poori list hai aur `0 0` sirf pehla element, dono `l = 0` ke saath. Values `1, 2, 3, ...` ke saath har galat shift ek alag, dikhne wala number deta hai, to sirf output dekh kar bata sakte ho ki kaunsi galti hui.

**Example 3:** `runs = 36 36 0`, sawaal `0 1`, `2 2` → `72`, `0`.

**Kyun ye example?** Doosra jawab ek akela maiden over hai, to use 0 print karna hai. Ye ek over ki sabse badi value, 36, bhi check karta hai.

Chalo Example 1 haath se karte hain, index 0 se. `0 2` ke liye: `runs[0] = 4`, phir `4 + runs[1] = 4 + 0 = 4`, phir `4 + runs[2] = 4 + 12 = 16`. `1 3` ke liye: `runs[1] = 0`, `0 + 12 = 12`, `12 + 6 = 18`. `4 4` ke liye: `runs[4] = 1`.

Pehla sawaal "pehle 1 over", "pehle 2 overs" aur "pehle 3 overs" ke totals se guzra: 4, 4, 16. List ke **shuruaati hisse ke ye totals** hi humein rakhne hain. Asli sawaal ye hai ki inhe number kaise karein.

Observations:

- **0-based list ka shuruaati hissa matlab "pehle `k` elements".** Pehle 0 elements kuch nahi. Pehla 1 element `runs[0]`. Pehle 3 elements `runs[0..2]`. To in totals ko unki **lambai `k`** se number karna swaabhaavik hai, 0 se `n` tak. Isse `n + 1` totals bante hain, `n` nahi.
- **Over `l` se `r` matlab "pehle `r + 1` overs" minus "pehle `l` overs".** Pehle `r + 1` overs hain `runs[0..r]`. Pehle `l` overs hain `runs[0..l - 1]`, theek wo hissa jo range se pehle aata hai.
- **Ye `l = 0` par bina special case chalta hai.** "Pehle 0 overs" ek khaali hissa hai jiska total 0 hai.

To hum `pre[k]` = pehle `k` overs ka total define karte hain, yaani `runs[0] + ... + runs[k - 1]`, `pre[0] = 0` ke saath. Tab

```
runs[l] + ... + runs[r] = pre[r + 1] - pre[l]
```

Dheere padho: `pre[r + 1]` me `r + 1` overs hain, number 0 se `r`. `pre[l]` me `l` overs hain, number 0 se `l - 1`. Unke antar me overs `l` se `r` hain. Usme `(r + 1) - l = r - l + 1` overs hain, jo inclusive range ki sahi ginti hai.

> **Note:** Yaad rakhne ka achha tareeka: `pre[k]` ginta hai **kitne** elements, to uska index ek lambai hai, position nahi. Lambaiyan 0 se `n` tak jaati hain, to `pre` me `n + 1` khaane hain. Positions 0 se `n - 1` tak jaati hain. Lambai ko position ke saath milana hi off-by-one bugs ki jad hai.

### Brute force

Seedha tareeka har sawaal ke overs jodta hai.

```
for each question (l, r):
    total = 0
    for i = l to r: total += runs[i]
    print total
```

Ye sahi hai, aur yahi `brute.py` hai jo hamare chhote tests check karta hai. Python me loop `for i in range(l, r + 1)`, ya C++ aur Java me `for (int i = l; i <= r; i++)`, `r` ko shaamil karta hai. Wo `+ 1` aur wo `<=` wahi "`r` shaamil hai" wali baat hai jo prefix formula ko bhi maanni hogi.

Isme har sawaal par `n` jod tak lagte hain, to kul `n · q`. Limits par ye `10^5 · 4 · 10^4 = 4 · 10^9` jod hain. Judge machine ek second me lagbhag `10^8` se `10^9` seedhe kadam karti hai, to ye achhe se achha kai second hai, limit se upar. Aur is tarah ka sawaal, "2 overs ke beech runs", asli app me coach baar-baar poochhega, to humein har jawab `O(1)` me chahiye.

### Optimal

**Step 1: `n + 1` khaanon wala `pre` banao.** `pre[0] = 0`. `i` ko 0 se `n - 1` tak: `pre[i + 1] = pre[i] + runs[i]`. Over `i` judne ke baad `pre[i + 1]` me over 0 se `i` hain.

**Step 2: jawab do.** Har sawaal ke liye `pre[r + 1] - pre[l]` print karo.

Chalo Example 1 ke liye `pre` index 0 se banate hain:

- `pre[0] = 0`, pehle 0 overs.
- `i = 0`: `pre[1] = pre[0] + runs[0] = 0 + 4 = 4`.
- `i = 1`: `pre[2] = pre[1] + runs[1] = 4 + 0 = 4`.
- `i = 2`: `pre[3] = pre[2] + runs[2] = 4 + 12 = 16`.
- `i = 3`: `pre[4] = pre[3] + runs[3] = 16 + 6 = 22`.
- `i = 4`: `pre[5] = pre[4] + runs[4] = 22 + 1 = 23`.

To `pre = 0 4 4 16 22 23`, 5 overs ke liye 6 khaane. Ab sawaal:

- `0 2`: `pre[3] - pre[0] = 16 - 0 = 16`. ✓
- `1 3`: `pre[4] - pre[1] = 22 - 4 = 18`. ✓
- `4 4`: `pre[5] - pre[4] = 23 - 22 = 1`. ✓

Sanity checks: `pre[5] = 23` saare 5 overs ka total hai, `4 + 0 + 12 + 6 + 1 = 23`. Aur sabse bada index jo hum kabhi padhte hain wo `r + 1 ≤ n` hai, aakhri khaana, jabki sabse chhota `l ≥ 0` hai, pehla khaana. Koi sawaal array ke bahar nahi ja sakta. Kisi bhi range formula ko check karne ka ye tez tareeka hai: sabse chhote aur sabse bade allowed `l` aur `r` daalo, aur dekho kaunse khaane padhe jaate hain.

**Ye sahi kyun hai?** Build loop se, har `k` ke liye 0 se `n` tak `pre[k] = runs[0] + ... + runs[k - 1]` (`k = 0` par jod khaali hai, to 0). `0 ≤ l ≤ r ≤ n - 1` ke liye, `pre[r + 1] = runs[0] + ... + runs[l - 1] + runs[l] + ... + runs[r]`, aur `pre[l] = runs[0] + ... + runs[l - 1]`. Common hissa kat jaata hai, aur `runs[l] + ... + runs[r]` bachta hai.

**Ek aur sahi tareeka.** Kuch log `pre` ko size `n` ka rakhte hain, `P[i] = runs[0] + ... + runs[i]`, yaani position `i` **tak aur usse milakar** ka total. Tab jawab `l > 0` par `P[r] - P[l - 1]` hai, aur `l = 0` par `P[r]`. Ye sahi hai, par isme special case chahiye, aur use bhoolna is samasya ka sabse aam bug hai. `n + 1` wale version me koi special case nahi, isliye hum wahi use karte hain.

Ab lalchaane wale galat raaste. Ye 3 asli code se aate hain.

**Galat raasta 1: size-`n` array bina special case ke.** `P[i] = runs[0] + ... + runs[i]` banao, phir har sawaal ka jawab `P[r] - P[l - 1]`. `l > 0` par ye sahi hai. `l = 0` par ye `P[-1]` padhta hai. Aage kya hota hai ye language par depend karta hai:

- **C++** me `vector` ya array par `P[-1]` **undefined behaviour** hai. Ye array se pehle padi jo bhi memory ho, wo padhta hai. Program kachra print kar sakta hai, ya tumhari machine par sahi number aur judge par galat bhi de sakta hai.
- **Java** me ye `ArrayIndexOutOfBoundsException` phenkta hai. Kam se kam dikh to jaata hai.
- **Python** me `P[-1]` **legal** hai: iska matlab aakhri element. To jawab ban jaata hai `P[r] - (total of all overs)`. Example 1 par `0 2` deta hai `16 - 23 = -7`. Na crash, na warning, bas runs ki ek negative ginti.

Python wala case sabse khatarnaak hai, kyunki kuch nahi batata. **Seekh: Python me negative index kabhi "kuch nahi" nahi hota. Agar tumhara formula `-1` bana sakta hai, to wo chupchaap list ka end padh lega.**

**Galat raasta 2: sahi `pre`, galat formula.** `n + 1` khaanon wala `pre` sahi banao, aur phir lesson ki recipe `pre[r] - pre[l - 1]` type kar do. **Lekin ye galat jawab hai!** Hamare `pre` ke saath ye pehle `r` overs minus pehle `l - 1` overs hai, yaani over `l - 1` se `r - 1`: hissa 1 baayein khisak gaya. Example 2 par `2 5` deta hai `pre[5] - pre[1] = 15 - 1 = 14`, jo `2 + 3 + 4 + 5` hai, 18 ki jagah. Aur `0 0` `pre[-1]` padhta hai, jo Java me crash hota hai. Formula sirf `pre` ke usi matlab ke saath sahi hai jiske liye wo bana tha.

**Galat raasta 3: bhoolna ki `r` shaamil hai.** Jawab `pre[r] - pre[l]`. Ye pehle `r` overs minus pehle `l` overs hai, yaani over `l` se `r - 1`. Ye saaf dikhta hai aur kabhi bounds ke bahar nahi jaata, to kabhi crash nahi hota. Example 1 par `4 4` deta hai 1 ki jagah `pre[4] - pre[4] = 0`. Hamare tests me aise hisse hain jahan saare runs over `r` me hain, to ye version wahan 0 print karta hai aur pakda jaata hai.

Neeche ek chhoti table hai ki sawaal `(l, r)` ke liye har version kya padhta hai. Jab bhi shak ho, aisi table khud likhna faayde ka hai.

```
formula             with pre of size n + 1   overs it adds
pre[r + 1] - pre[l]  correct                  l .. r
pre[r] - pre[l - 1]  1-based recipe           l - 1 .. r - 1  (and pre[-1] at l = 0)
pre[r] - pre[l]      r treated as excluded    l .. r - 1
```

**C++: banao aur jawab do.**

```cpp
vector<int> runs(n);
for (int i = 0; i < n; i++) cin >> runs[i];
vector<long long> pre(n + 1, 0);
for (int i = 0; i < n; i++) {
    pre[i + 1] = pre[i] + runs[i];
}
for (int k = 0; k < q; k++) {
    int l, r;
    cin >> l >> r;
    long long total = pre[r + 1] - pre[l];
    out += to_string(total);
    out += '\n';
}
```

`runs` statement ke 0-based indexes hi rakhta hai, bilkul waise jaise app rakhta hai, to "over number" aur "array index" ke beech koi anuvaad nahi. Sirf `pre` 1 lamba hai. Build loop `i` ko positions 0 se `n - 1` par chalata hai aur khaana `i + 1` likhta hai.

**Java: wahi steps.**

```java
int[] runs = new int[n];
for (int i = 0; i < n; i++) runs[i] = in.nextInt();
long[] pre = new long[n + 1];
for (int i = 0; i < n; i++) {
    pre[i + 1] = pre[i] + runs[i];
}
StringBuilder out = new StringBuilder();
for (int k = 0; k < q; k++) {
    int l = in.nextInt(), r = in.nextInt();
    long total = pre[r + 1] - pre[l];
    out.append(total).append('\n');
}
System.out.print(out);
```

`new long[n + 1]` saare zero se shuru hota hai, to `pre[0] = 0` pehle se hai. Jawab `StringBuilder` me jaate hain aur ek baar print hote hain.

## Code likho

Agar `pre[k]` ka matlab tay hai, to code apne aap likh jaata hai. Pehle sanity checks:

- Kya `pre` me `n + 1` khaane hain, aur `pre[0] = 0` hai?
- Kya build loop positions `0` se `n - 1` par chalta hai aur `pre[i + 1]` likhta hai?
- Kya jawab `pre[r + 1] - pre[l]` hai?
- `l = 0` par kaunsa khaana padha jaata hai? Wo `pre[0]` hona chahiye, kabhi `pre[-1]` nahi.
- `r = n - 1` par kaunsa khaana padha jaata hai? Wo `pre[n]` hona chahiye, aakhri wala.
- Kya output har sawaal ki 1 line hai, order me?

[[code-tabs]]

Saare 5 references `n + 1` khaanon wala wahi `pre` aur wahi formula use karte hain. Starter tumhe padhna aur print karna deta hai; build aur formula tum bharte ho.

> **Note:** Agar range formula par shak ho, to submit se pehle use 3 sawaalon par test karo: index 0 par ek akela element, index `n - 1` par ek akela element, aur poori list. Ye 3 lagbhag har off-by-one pakad lete hain.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur indexes dekhte hain. Har build step over `i` se `pre[i + 1]` likhta hai, aur har sawaal 2 khaane padhta hai.

[[visual:overs-prefix-dry-run]]

`pre` banta hai `0 4 4 16 22 23`. Sawaal pehle `pre[3]` aur `pre[0]` padhte hain, phir `pre[4]` aur `pre[1]`, phir `pre[5]` aur `pre[4]`, aur `16`, `18`, `1` print karte hain. Dhyaan do ki sawaal `0 2` `pre[0]` padhta hai, khaali prefix, aur sawaal `4 4` `pre[5]` padhta hai, aakhri khaana. `pre` ke dono sire use hote hain, aur uske bahar kuch nahi.

**Time complexity:** `pre` banane ke liye 1 pass aur har sawaal par 1 ghatav, to `O(n + q)`. Limits par ye `4 · 10^9` ki jagah lagbhag `1.4 · 10^5` kadam hain.

**Space complexity:** `runs` aur `pre` ke liye `O(n)`.

Dilchasp observations:

- **`pre` ko lambai se index karo, position se nahi.** `pre[k]` matlab "pehle `k` elements". Isse `pre` size `n + 1` ka banta hai aur formula `pre[r + 1] - pre[l]` bina special case ke.
- **Formula ek definition ka hota hai.** `pre[r] - pre[l - 1]` 1-based data ke liye sahi hai jahan `pre[i]` = "din 1 se `i`". 0-based data par le jaao to galat hai. Range formula kabhi uski `pre` definition ke bina copy mat karo.
- **`[l, r]` inclusive matlab `[l, r + 1)` half-open.** `r` par `+ 1` "dono sire shaamil" ko "shuru shaamil, end nahi" me badal deta hai, aur half-open ranges saaf ghat-ti hain: `[0, r + 1)` minus `[0, l)` hai `[l, r + 1)`.
- **Bounds ke bahar padhna har language me alag behave karta hai.** C++ chup aur undefined, Java crash, Python chupchaap ghoom jaata hai. `l = 0` wala ek test in 3 ko pakad leta hai.
- **Chhoti values bhi bade bug chhupa sakti hain.** Yahan har total `int` me aata hai, to overflow ka khatra nahi. Saari mushkil 1 index me hai.

Humne kaise test kiya:

- Brute force ne, over-ba-over jod kar, har chhota test check kiya.
- Har sample me `l = 0` wala sawaal hai, to `pre[-1]` wale bugs turant fail hote hain: Python me galat numbers, Java me crash.
- Aise hisse jinke saare runs over `r` me hain, `pre[r] - pre[l]` pakadte hain.
- `n - 1` par khatam hone wale sawaal aakhri khaana `pre[n]` check karte hain.
- Ek-over wale sawaal aur poore season wale sawaal, saare 36 wale ek season ke saath, lambai ke dono chhor check karte hain.
- `10^5` overs aur `4 · 10^4` sawaalon wale bade random tests speed check karte hain.

Aam galtiyan:

- 1-based example se `pre[r] - pre[l - 1]` copy karna.
- Size-`n` prefix jisme `l = 0` ka special case nahi.
- `r` ko bahar maanna, jaise `pre[r] - pre[l]` me.
- Build ko `i = 0` se `pre[i] = pre[i - 1] + runs[i]` likhna, jo shuru me hi `pre[-1]` padhta hai.
- "Lesson ka formula use karne ke liye" sawaalon ko 1-based me badalna aur phir `l` aur `r` me se sirf ek ko badalna.

Is chapter ki related problems: `rainfall-range-totals` (wahi idea 1-based dinon aur 64-bit totals ke saath) aur `even-readings-in-range` (counts ka prefix). `circular-track-sums` aage jaata hai: aisi range jo list ke end se ghoom kar shuru par aa sakti hai.

Interview follow-ups:

- **Agar sawaal 1-based hote par list 0-based rehti?** Tab din `d` hai `runs[d - 1]`, aur dinon ka hissa `[l, r]` hamare `pre` ke saath `pre[r] - pre[l - 1]` hai. Wahi `pre`, alag formula, kyunki sawaalon ka matlab alag hai.
- **Agar `r` shaamil na hota, jaise Python slices `runs[l:r]` me?** Tab jawab `pre[r] - pre[l]` hai, aur `l = r` matlab khaali range jiska total 0 hai. Half-open ranges hi wajah hain ki Python ka `range` aur slices end se pehle ruk jaate hain.
- **Agar coach hisse ka run rate poochhe?** Total ko overs ki ginti, `r - l + 1`, se bhaag do. Ginti ko upar wale note ke 3-sawaal test se check karo.
- **Agar match ke dauran overs aate rahein?** Jodna aasan hai: har naye over par `pre` 1 khaana badhta hai, `pre.push_back(pre.back() + x)`. Purana over badalna mushkil case hai aur Fenwick tree maangta hai.
- **Agar poochhna ho "kaunsa pehla over hai jahan season total 500 tak pahunchta hai"?** Runs kabhi negative nahi, to `pre` kabhi nahi ghatta, aur `pre` par binary search iska jawab `O(log n)` me deta hai.

**Revision card:** 0-based list → size `n + 1` ka `pre`, `pre[0] = 0`, `pre[i + 1] = pre[i] + runs[i]`; inclusive `[l, r]` hai `pre[r + 1] - pre[l]`; `O(n + q)`; jaal hain 1-based recipe `pre[r] - pre[l - 1]` (galat overs, `l = 0` par `pre[-1]`) aur `pre[r] - pre[l]` (over `r` bhool jaata hai).

**Range formula likhne se pehle zor se bolo ki `pre[k]` ka matlab kya hai: jab uska index ek lambai ho, to formula ko koi special case nahi chahiye.**
