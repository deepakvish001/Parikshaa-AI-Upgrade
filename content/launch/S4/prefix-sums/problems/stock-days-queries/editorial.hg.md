## Samasya

**Ek godown ke rozana stock badlaav `c[1..n]` diye hain, din `i` ke ant me stock `S[i] = c[1] + ... + c[i]` hai. `q` sawaalon ke jawab do: din `l` se `r` tak ke liye `S[l] + S[l + 1] + ... + S[r]` print karo, un dinon ke stock-days.**

```
Input:
5 3
3 -1 2 -5 4
1 5
2 4
4 5

Output:
11
5
2
```

5 dinon ke ant me stock `S = 3, 2, 4, -1, 3` hai. Din 1 se 5 dete hain `3 + 2 + 4 - 1 + 3 = 11`. Din 2 se 4 dete hain `2 + 4 - 1 = 5`. Din 4 se 5 dete hain `-1 + 3 = 2`: din 4 backlog ka din hai, aur wo apna negative stock jodta hai.

## Samasya samjho

Turant code par mat koodo. Is problem me **jod ki 2 parten** hain, aur lagbhag har galti inhe milaane se aati hai. To chalo inke naam rakhte hain.

- **Parat 0, badlaav:** `c[i]`, din `i` par kitni boriyan aayin (positive) ya gayin (negative).
- **Parat 1, stock:** `S[i] = c[1] + ... + c[i]`, din `i` ke ant me godown ki boriyan. Ye badlaavon ka running total hai. Ye negative ho sakta hai, jiska matlab backlog hai.
- **Parat 2, bill:** sawaal `(l, r)` ke liye jod `S[l] + ... + S[r]`. Ye ek range sum hai, par stock par, badlaavon par nahi.

Ye raha Sample 1, din-ba-din:

| din | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| c (badlaav) | 3 | -1 | 2 | -5 | 4 |
| S (stock) | 3 | 2 | 4 | -1 | 3 |

Sawaal "din 2 se 4" doosri row ko din 2 se din 4 tak jodta hai: `2 + 4 + (-1) = 5`. Ye pehli row **nahi** jodta: `-1 + 2 - 5 = -4` un dinon me stock ka badlaav hota, ek alag cheez.

**Ye number kisi ko kyun chahiye?** Jo godown har bori har din ka kiraya leta hai wo aisa hi bill bhejta hai: 4 boriyan 1 din ke liye aur 1 bori 4 din ke liye, dono "4 bag-days" ki padti hain. Dinon par stock jodna theek yahi deta hai. Yahan backlog wale din minus sign ke saath, credit ki tarah, ginte hain, to bill seedha jod hi rehta hai.

> **Note:** Interview me sabse pehle poochho "aakhir joda kya ja raha hai?". "Din `l` se `r` tak ka jod" ka matlab badlaav bhi ho sakta hai aur level bhi. Ek galat andaaza aur har jawab galat, chahe code perfect ho.

Hal ka dhaancha, hal jaane se pehle:

```
read n, q and c[1..n] -> prepare something in O(n) -> answer each (l, r) in O(1) -> print q lines
```

### Input ke sawaal

- Kitne din? **1 se 2 · 10^5 tak.**
- Kitne sawaal? **1 se 5 · 10^4 tak.**
- Badlaav kitna bada? **-10^4 se 10^4 tak.** Ye 0 bhi ho sakta hai aur negative bhi.
- Kya hamesha `l ≤ r`? **Haan,** aur dono 1 aur `n` ke beech hain. Din 1 se gine jaate hain.
- Kya ek hi sawaal dobara aa sakta hai? **Haan.** Har copy ki apni line hai.

### Output ke sawaal

- Kitni lines? **Har sawaal ki 1, `q` lines.**
- Kya jawab negative ho sakta hai? **Haan,** jab backlog wale din baakiyon par bhaari padein. Ye 0 bhi ho sakta hai.
- Jawab kitna bada ho sakta hai? `i` dinon ke baad stock size me zyada se zyada `10^4 · i` hai, yaani zyada se zyada `2 · 10^9`. Ye abhi bhi `int` me aata hai, jo `2,147,483,647` tak rakhta hai, par bas kinaare par. Bill aisi `2 · 10^5` values jodta hai: zyada se zyada `10^4 · (1 + 2 + ... + n) = 10^4 · n(n + 1) / 2`, lagbhag `2 · 10^14`. **Iske liye 64 bits chahiye:** C++ me `long long`, Java me `long`.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch sawaal haath se hal karte hain.

**Example 1:** Sample 1, `c = 3 -1 2 -5 4` sawaalon `(1, 5)`, `(2, 4)`, `(4, 5)` ke saath → `11`, `5`, `2`.

**Kyun ye example?** Isme ek negative badlaav aur ek backlog wala din hai (din 4, stock -1), aur iske sawaal din 1 se, beech se, aur ant ke paas se shuru hote hain. Din 1 se shuru hone wala sawaal check karta hai ki "`l` se pehle ka din" tab bhi sambhla jaaye jab aisa koi din hi nahi.

**Example 2:** `c = -2 -3 1 0`, sawaal `(1, 1)`, `(2, 3)`, `(1, 4)` → `-2`, `-9`, `-15`.

**Kyun ye example?** Godown har din backlog me hai, to har jawab negative hai. Isme 1 din ka sawaal bhi hai, `(1, 1)`, sabse chhoti range, aur ek din jiska badlaav 0 hai par stock phir bhi -4 hai, 0 nahi.

**Example 3:** `c = 5 0 0`, sawaal `(2, 3)`, `(1, 3)` → `10`, `15`.

**Kyun ye example?** Ye jaal apne sabse saaf roop me hai. Din 2 aur 3 par koi badlaav nahi, phir bhi godown dono din 5 boriyan rakhta hai, to din 2 se 3 ka bill 10 hai. Jo hal badlaav jodta hai wo 0 print karta hai. Jo hal "din `l` par stock naye sire se shuru karta hai" wo bhi 0 print karta hai.

**Example 4:** `c = 5 -5 5 -5 5 -5`, sawaal `(1, 6)` → `15`.

**Kyun ye example?** Stock 5, 0, 5, 0, 5, 0 uchhalta hai, aur saare 6 dinon ka kul badlaav 0 hai. Bill 15 hai: 5 boriyon wale 3 din. Ye phir dikhata hai ki bill levels par tika hai, jabki kul badlaav sab kuch chhupa sakta hai.

Chalo din 1 se shuru karte hain aur Example 1 haath se hal karte hain. Pehle stock, 1 din ek baar me:

- `S[1] = 3`.
- `S[2] = S[1] + c[2] = 3 + (-1) = 2`.
- `S[3] = 2 + 2 = 4`.
- `S[4] = 4 + (-5) = -1`.
- `S[5] = -1 + 4 = 3`.

Phir sawaal, stock jodkar:

- `(1, 5)`: `3 + 2 + 4 + (-1) + 3 = 11`.
- `(2, 4)`: `2 + 4 + (-1) = 5`.
- `(4, 5)`: `-1 + 3 = 2`.

Observations:

- **Stock badlaavon ka prefix sum hai.** `S[i] = S[i - 1] + c[i]`, `S[0] = 0` ke saath kyunki godown khaali shuru hota hai.
- **Har sawaal `S` par range sum hai.** `c` par nahi. Aur ek fixed array par range sums ka jawab prefix sums O(1) me dete hain.
- **To hume prefix sum ka prefix sum chahiye.** `c` se `S` banao, phir `S` ka running total banao.
- **Din `l` se pehle ka stock maayne rakhta hai.** Din `l` ki subah godown me jo kuch hai wo wahin rehta hai aur `l` se `r` tak har din bill hota hai.

**Pehle ek galat raasta.** Is chapter ki seekh hai "range sum = `pre[r] - pre[l - 1]`", to haath apne aap chal padta hai: `c` par `pre` banao aur `pre[r] - pre[l - 1]` print karo. Example 1 ke sawaal `(2, 4)` par ye deta hai `c[2] + c[3] + c[4] = -1 + 2 - 5 = -4`. **Lekin ye galat jawab hai!** Jawab 5 hai. `c` par `pre[r] - pre[l - 1]` hai `S[r] - S[l - 1]`, din `l - 1` ki shaam se din `r` ki shaam tak stock ka badlaav. Ye 2 dinon ke baare me 1 number hai, beech ke saare dinon ka jod nahi. **Seekh: prefix sum "jis array par bana uska jod" batata hai. Poochho ki sawaal kaunsa array jodta hai, aur prefix sum usi array par banao.**

**Doosra galat raasta.** Koi problem dekhkar stock din `l` se banata hai: "din `l` se `r` tak, 0 se shuru karo aur chalte hue `c[l]`, `c[l + 1]`, ... jodo". Example 3 ke sawaal `(2, 3)` par stock 0 se shuru hota hai, `c[2] = 0` aur `c[3] = 0` jodta hai, aur bill 0 aata hai. **Lekin ye galat jawab hai!** Din 1 ki 5 boriyan din 2 aur 3 par bhi godown me hain. Dobara shuru kiya stock har din `S[l - 1]` se chhota hai, to dobara shuru kiya bill `(r - l + 1) · S[l - 1]` se chhota hai. **Seekh: running total apne se pehle ki har cheez par tika hai. `S` ki range sirf `c` ki range se dobara nahi ban sakti.**

### Brute force

Seedha tareeka kahaani ke peechhe chalta hai: har sawaal ke liye din 1 se chalo, stock rakho, aur din `l` se `r` par use bill me jodo.

```
for each question (l, r):
    stock = 0, bill = 0
    for day = 1 .. r:
        stock += c[day]
        if day >= l: bill += stock
    print bill
```

Ye saaf taur par sahi hai: stock din 1 se banta hai, to ye asli `S[day]` hai, aur bill theek din `l` se `r` jodta hai. Isme `stock` aur `bill` 64-bit hain.

Ye kitna dheema hai? Har sawaal `n` din tak chalta hai. `n = 2 · 10^5` aur `q = 5 · 10^4` ke saath ye `10^10` steps tak hai. Hamare sabse bade tests me (2 · 10^5 din aur 4 · 10^4 sawaal jo sab aakhri din tak jaate hain) ye `8 · 10^9` steps hain, aur C++ version 1 second ki limit ke saamne 5 second se zyada leta hai. Chhote tests ke liye ye accha checker hai.

Barbaadi kahan hai? Har sawaal wahi stock values `S[1], S[2], ...` dobara banata hai, aur phir lagbhag wahi din dobara jodta hai. Dono kaam ek baar, sawaalon se pehle, ho sakte hain.

### Optimal

Dono prefix steps ek baar karo.

**Step 1: stock.** `S[0] = 0` aur `i = 1..n` ke liye `S[i] = S[i - 1] + c[i]`.

**Step 2: running bill.** Maano `P2[i] = S[1] + S[2] + ... + S[i]`, din 1 se `i` tak ke stock-days. Tab `P2[0] = 0` aur `P2[i] = P2[i - 1] + S[i]`.

**Step 3: har sawaal.** Din `l` se `r` ke stock-days hain din 1 se `r` ke stock-days, minus din 1 se `l - 1` ke:

```
answer(l, r) = P2[r] - P2[l - 1]
```

Chalo Example 1 chalaate hain:

| i | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| c[i] | - | 3 | -1 | 2 | -5 | 4 |
| S[i] | 0 | 3 | 2 | 4 | -1 | 3 |
| P2[i] | 0 | 3 | 5 | 9 | 8 | 11 |

- `(1, 5)`: `P2[5] - P2[0] = 11 - 0 = 11`.
- `(2, 4)`: `P2[4] - P2[1] = 8 - 3 = 5`.
- `(4, 5)`: `P2[5] - P2[3] = 11 - 9 = 2`.

Saare 3 haath wale run se milte hain. Dhyaan do `P2[4] = 8` `P2[3] = 9` se chhota hai: din 4 ka stock -1 hai, to wo running bill ghataata hai. `P2` ka badhna zaroori nahi.

Aur Example 3, `c = 5 0 0`: `S = 5 5 5`, `P2 = 5 10 15`. Sawaal `(2, 3)` hai `P2[3] - P2[1] = 15 - 5 = 10`. Din 1 se aayi 5 boriyan `S[2]` aur `S[3]` ke andar hain, to formula bina kisi khaas dhyaan ke unka bill bana deta hai.

Example 2 bhi chalaane layak hai, kyunki har number negative hai. `c = -2 -3 1 0` deta hai `S = -2 -5 -4 -4` aur `P2 = -2 -7 -11 -15`. Sawaal `(2, 3)` hai `P2[3] - P2[1] = -11 - (-2) = -9`. Negative `P2[l - 1]` ghataana use wapas jodta hai, jo sahi hai: din 1 se 3 ka kharcha -11, akele din 1 ka -2, to din 2 se 3 ka -9. Formula ko signs se koi matlab nahi, jab tak type unhe rakh sake. Sawaal `(1, 1)` hai `P2[1] - P2[0] = -2`, 1 din ki range, aur `(1, 4)` hai `P2[4] - P2[0] = -15`.

**Ek tasveer jo madad karti hai.** Stock ko bar chart ki tarah banao: din `i` `S[i]` oonchaai ka ek bar hai, stock ke liye upar aur backlog ke liye neeche. Din `l` se `r` ka bill `l` se `r` tak ke bars ka kul area hai, line ke neeche wale bars negative area ginte hain. `P2[i]` din 1 se din `i` tak ka area hai. To jawab hai "`r` tak ka area minus `l - 1` tak ka area", jaise ek lambe feete se ek hissa kaatna, ek hi sire se 2 lambaaiyan naapkar. Badlaav `c[i]` sirf pados ke bars ke beech ke kadam hain. `l` se `r` tak ke kadam batate hain ki range ke andar bars kaise hilte hain, par ye nahi ki pehla bar kitna ooncha khada hai, aur pehle bar ki oonchaai `S[l - 1] + c[l]` hai, jo `l` se pehle ke dinon par tiki hai.

> **Note:** Dono arrays 1-based rakho, aage ek 0 ke saath: `S[0] = 0` aur `P2[0] = 0`. Tab `P2[l - 1]` `l = 1` ke liye bina kisi `if` ke chalta hai, aur statement ke 1-based din code ke indexes se milte hain. 0-based arrays ko 1-based dinon se milaana yahan sabse aam off-by-one galti hai.

**C++.**

```cpp
vector<long long> stock(n + 1, 0), p2(n + 1, 0);
for (int i = 1; i <= n; i++) {
    stock[i] = stock[i - 1] + c[i];
    p2[i] = p2[i - 1] + stock[i];
}
// for each question (l, r):
long long ans = p2[r] - p2[l - 1];
```

Dono vectors `long long` hain. In limits par akela `stock` `int` me aa jaata, par `p2` nahi, aur types milaana `p2[i - 1] + stock[i]` me chupchaap overflow ko bulaata hai. Dono ke liye 64 bits ka koi kharcha nahi.

**Java.**

```java
long[] stock = new long[n + 1], p2 = new long[n + 1];
for (int i = 1; i <= n; i++) {
    stock[i] = stock[i - 1] + c[i];
    p2[i] = p2[i - 1] + stock[i];
}
// for each question (l, r):
long ans = p2[r] - p2[l - 1];
```

`new long[n + 1]` zeros se bhara shuru hota hai, to `stock[0] = 0` aur `p2[0] = 0` muft me milte hain. Java me `int` overflow crash nahi karta: wo ghoom jaata hai aur chupchaap galat number deta hai, aksar negative. Isiliye type shuru se sahi hona chahiye.

**Ye sahi kyun hai?** Definition se `P2[r] = S[1] + ... + S[l - 1] + S[l] + ... + S[r]` aur `P2[l - 1] = S[1] + ... + S[l - 1]`. Ghataane par pehle `l - 1` terms kat jaate hain aur theek `S[l] + ... + S[r]` bachta hai. Aur `S[i]` din 1 se banta hai, to ye asli stock hai, pehle se aayi boriyon samet. Ye wahi telescoping hai jo kisi bhi range sum me hoti hai; nayi baat sirf ye hai ki jis array ka hum prefix sum lete hain, `S`, wo khud ek prefix sum hai.

**Dekhne ka ek aur tareeka, 1 prefix level aur ek weight ke saath.** Bill ko badlaavon me likho. `i < l` wala badlaav `c[i]` range se pehle hua, to wo `d = l..r` ke har `S[d]` ka hissa hai: wo `r - l + 1` baar ginta hai. `l ≤ i ≤ r` wala badlaav `c[i]` `S[i], S[i + 1], ..., S[r]` ka hissa hai: wo `r - i + 1` baar ginta hai. To

```
answer(l, r) = (r - l + 1) * S[l - 1] + sum over i = l..r of c[i] * (r - i + 1)
```

Pehla hissa theek wahi hai jo "din `l` par dobara shuru" wala hal bhool jaata hai. Doosra hissa ek weighted range sum hai. Ye bhi 2 prefix sums se O(1) me ho sakta hai, ek `c[i]` ka aur ek `i · c[i]` ka, kyunki `c[i] · (r - i + 1) = (r + 1) · c[i] - i · c[i]`. Isse wahi jawab aate hain. Hum `P2` use karte hain kyunki wo idea 1 line me kehta hai, par weighted roop jaanna accha hai: jab weight har din 1 na ho to bill aise hi sambhalte hain.

Chalo weighted roop Example 3, `c = 5 0 0`, sawaal `(2, 3)` par jaanchte hain. Pehle se aaya hissa `(3 - 2 + 1) · S[1] = 2 · 5 = 10` hai. Andar ka hissa `c[2] · 2 + c[3] · 1 = 0` hai. Kul 10, pehle jaisa. "Restart" wala hal sirf andar ka hissa nikaalta hai aur 0 print karta hai, to ye batwaara theek dikhata hai ki wo kya chhodta hai.

**Complexity ke dabbe.** Brute force O(n · q) hai. Behtar kya ho sakta hai? Sorting kuch nahi deti, kyunki dinon ko apne kram me rehna hai. Binary search ko monotone array chahiye, aur `S` monotone nahi. O(n + q) ka matlab sawaalon se pehle O(n) kaam aur har sawaal O(1), jo theek 2 prefix passes dete hain. Isse behtar nahi ho sakta, kyunki kam se kam saare `n + 2q` numbers padhne hi padenge.

## Code likho

Agar 2 parten aur table saaf hain, to code chhota hai. Pehle sanity checks:

- Kya `S` aur `P2` ka size `n + 1` hai, index 0 par 0 ke saath?
- Kya `S` `c` se bana hai, aur `P2` `S` se (dobara `c` se nahi)?
- Kya jawab `P2[r] - P2[l - 1]` hai, `l - 1` ke saath, `l` nahi?
- Kya dono arrays 64-bit hain, aur ghataana bhi?
- Kya sawaalon ke jawab dono arrays poore hone ke baad diye jaate hain?
- Kya input tezi se padha jaata hai, aur kya `q` jawab 1 output string me jamaa hote hain?

**Input ke size ke baare me.** Sabse bade tests me 2 · 10^5 din aur hazaaron sawaal hain, 900 KB input ke kareeb. Isliye C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, Java chhoti `In` class (ek `BufferedReader` ek `StringTokenizer` ke saath), aur dono print karne se pehle poora output 1 string me banate hain. 5 · 10^4 lines ek-ek `cout` ya `System.out.println` se print karna chalta hai, par bekaar me samay barbaad karta hai.

**Ise brute force se jaancho.** Kisi bhi prefix formula par bharosa badhaane ka tez tareeka stress test hai: ek chhota script jo `n` aur `q` 10 tak ke random inputs banata hai, har ek par tez hal aur brute force chalata hai, aur pehle fark par ruk jaata hai. Chhote inputs me fail hone wala case haath se padhna aasan hota hai. Is problem ke liye aisa loop "din `l` par dobara shuru" wala bug kuch hi koshishon me pakad leta hai, kyunki lagbhag har random input me kisi sawaal ke liye `S[l - 1] ≠ 0` hota hai. `P2[l]` wali chook bhi turant pakadta hai. Ye `int` overflow nahi pakdega, kyunki chhote inputs ke totals chhote hote hain; uske liye jaan-boojhkar badi values wala test chahiye, isiliye hidden tests me ek hai.

**Overflow kaisa dikhta hai.** 1.2 · 10^5 dinon me se har din `+10^4` wale test me sawaal `(1, n)` ka jawab 72000600000000 hai. `int` wala Java hal iski jagah -231750144 print karta hai: asli value minus 2^32 ka koi multiple. Na kuch crash hota hai na koi chetaavni, isiliye "kya ye 2^31 − 1 paar kar sakta hai?" har prefix sum problem ki sanity checklist me hona chahiye.

[[code-tabs]]

C++ aur Java code kadam-kadam milte hain: `n`, `q` aur badlaav padho, 1 loop me `stock` aur `p2` banao, phir har sawaal ka jawab 1 ghataav se do. C version sirf running stock ek variable me rakhta hai, kyunki `P2[i]` nikalne ke baad `S[i]` dobara kabhi nahi chahiye, aur sirf `p2` store karta hai. JavaScript numbers ko 64-bit floats me rakhta hai, jo lagbhag 9 · 10^15 tak har poora number theek rakhte hain. Hamare totals size me lagbhag 2 · 10^14 se neeche rehte hain, to wahan saade numbers surakshit hain; teesra prefix level ya badi limits `BigInt` maangengi.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Hum stock aur running bill ko din-ba-din badhte dekhte hain, aur phir har sawaal ka jawab 1 ghataav se.

[[visual:stock-days-dry-run]]

Stock 3, 2, 4, -1, 3 banta hai aur `p2` 3, 5, 9, 8, 11. Sawaal dete hain `11 - 0 = 11`, `8 - 3 = 5` aur `11 - 9 = 2`.

**Time complexity:** `S` aur `P2` banane me O(n), aur har sawaal O(1), to kul O(n + q). `n = 2 · 10^5` aur `q = 5 · 10^4` ke liye ye lagbhag `2.5 · 10^5` simple steps hain, brute force ke `10^10` tak ke saamne.

**Space complexity:** 2 arrays ke liye O(n). Sawaalon ke liye sirf `P2` chahiye, to `S` ek akela running variable ho sakta hai.

Dilchasp observations:

- **Prefix sum ka bhi prefix sum liya ja sakta hai.** Doosra level "running totals ka jod" batata hai, aur wo usi tarah banta hai, har level 1 line.
- **Levels ke matlab alag hain.** `c` bahaav hai, `S` level hai, `P2` jama hua level. Ye poochhna ki sawaal kis ke baare me hai, aadha hal hai.
- **`l` se pehle ka sab maayne rakhta hai.** Pehle se aaya stock `S[l - 1]` `r - l + 1` baar bill hota hai. Jo hal sirf range ke andar dekhta hai wo sahi nahi ho sakta.
- **Har level size ko guna karta hai.** `c` 10^4 tak, `S` 2 · 10^9 tak, `P2` 2 · 10^14 tak. Ek level aur, aur type ko badhna padega.
- **`P2` ka badhna zaroori nahi.** Negative stock ke saath wo backlog wale dinon par girta hai, to kabhi mat maano ki `P2[r] ≥ P2[l - 1]`.

Humne kaise test kiya:

- Brute force ne, har sawaal par din chalkar, har chhota test check kiya.
- Din 1 se shuru hone wale sawaal `P2[0]` check karte hain; 1 din ke sawaal `l = r` check karte hain.
- Shuru ki deliveries se aaya stock, baad me chhote badlaavon ke saath, din `l` par stock dobara shuru karna pakadta hai.
- Har sample aur zyaadatar random tests stock ki jagah badlaav jodna pakadte hain.
- Har din `+10^4` wale, aur har din `-10^4` wale din totals ko lagbhag `7 · 10^13` aur `-6 · 10^13` tak le jaate hain, jo `int` pakadta hai.
- 2 · 10^5 din aur 5 · 10^4 tak sawaal jo der wale dinon tak jaate hain O(n · q) walk pakadte hain.

Aam galtiyan:

- Bill ki jagah `c[l] + ... + c[r]`, stock ka badlaav, print karna.
- Din `l` par stock 0 se shuru karna.
- `P2` (ya jod `P2[i - 1] + S[i]`) ko 32-bit `int` me rakhna.
- `P2[l - 1]` ki jagah `P2[l]` use karna, jo din `l` ko bill se hata deta hai.
- 1-based dinon ke saath 0-based arrays, taaki har jawab 1 din khisak jaaye.

Is chapter ke related problems: `rainfall-range-totals` (`pre[r] - pre[l - 1]` wala basic range sum), `over-runs-zero-based` (wahi range sums 0-based positions ke saath, jahan off-by-one jagah badalta hai) aur `peak-score-until-day` (running total ki ek running value, yahan doosre jod ki jagah maximum).

Interview follow-ups:

- **Agar sawaal dinon ka average stock ho?** Jawab ko `r - l + 1` se bhaag do. Interviewer se round karne ka tareeka tay karo, aur bhaag ant ke liye rakho taaki jod exact rahe.
- **Agar sawaalon ke beech koi badlaav `c[i]` update ho sake?** Tab prefix arrays purane pad jaate hain. Weighted roop lo: 2 Fenwick trees rakho, ek `c[i]` ka aur ek `i · c[i]` ka, aur har update aur har sawaal O(log n) ka padta hai.
- **Agar bill teesra level use kare, `P2` ka jod?** `P3` usi tarah banao. Totals lagbhag `n` ke ek aur factor se badhte hain, to in limits par wo 64 bits paar karenge aur 128-bit numbers ya modulus maangenge.
- **Agar godown `s0` boriyon se shuru ho?** Har `S[i]` `s0` se badhta hai, to jawab `(r - l + 1) · s0` se badhta hai. Ise ant me jodo, ya `S[0] = s0` rakho aur weighted formula lo.
- **Agar din bina kram ke (day, change) pairs me aayein?** Pehle unhe din se sort karo, ya har badlaav ko din se indexed array me daalo, phir prefix levels banao.

**Revision card:** `S` = `c` ka prefix sum; `P2` = `S` ka prefix sum; jawab = `P2[r] - P2[l - 1]`; O(n + q); dono levels 64-bit; kabhi `c[l..r]` mat jodo, kabhi din `l` par stock dobara shuru mat karo.

**2 prefix sums ghataane se pehle poochho ki sawaal kaunsa array jodta hai: jab wo running total ho, to us running total ka prefix sum lo.**
