## Samasya

**Har round me tumhe `n` aur `k` milte hain, `1 ≤ k < n` ke saath. Tiles `1..n` ka koi bhi order print karo, har tile theek ek baar, aisa ki `n - 1` chhalaang lambaiyan `|p[i] - p[i + 1]|` theek `k` alag values len.**

```
Input:
2
5 2
4 3

Output:
1 3 2 4 5
1 4 2 3
```

Round 1 me `1 3 2 4 5` ki chhalaangein `2, 1, 2, 1` hain: values 1 aur 2, yaani 2 alag values. Round 2 me `1 4 2 3` ki chhalaangein `3, 2, 1` hain: 3 alag values. Bahut se doosre orders bhi utne hi achhe hain, aur judge unme se koi bhi accept karta hai.

## Samasya samjho

Ye ek **construction** problem hai. Koi humse achhe orders ginne ya sabse achha dhoondhne ko nahi keh raha. Humein ek achha order **banana** hai aur print karna hai. Ek checker hamara order padhta hai aur use test karta hai, to hum theek kaun se numbers print karein, ye hamari marzi hai.

Chalo hisson ke naam rakhte hain.

- **Order:** `p[1], p[2], ..., p[n]`, `1..n` ka ek permutation. Har tile ek baar aata hai, koi tile chhoot-ta nahi, koi tile dohraata nahi.
- **Chhalaang:** order ke 2 padosiyon ke beech lambai `|p[i] - p[i + 1]|`. Kul `n - 1` chhalaangein hain.
- **Chhalaang ki tarah:** alag alag chhalaang lambaiyon ka set. Order `1 3 2 4 5` me 4 chhalaangein hain par sirf 2 tarah, `{1, 2}`.

Chhalaang ki lambai kaun si values le sakti hai? `1..n` ke 2 alag tiles kam se kam 1 door hain aur zyada se zyada `n - 1` door (tiles 1 aur `n`). To har chhalaang lambai `1..n - 1` me hai, aur tarah ki ginti 1 aur `n - 1` ke beech hai. Input vaada karta hai ki `1 ≤ k ≤ n - 1`, to kam se kam ginti kabhi range se bahar nahi hoti. Hum dekhenge ki aisa har `k` sach me mil sakta hai, to koi "impossible" case nahi, koi -1 nahi.

> **Note:** Construction problems me sabse aam chinta hai "mera output sample output se alag hai, to zaroor galat hoga". Aisa nahi hai. Statement ka rule padho: koi bhi achha order accept hota hai. Round 2 me order `4 1 3 2` (chhalaangein 3, 2, 1) utna hi sahi hai jitna sample ka `1 4 2 3`. **Tumhara kaam property poori karna hai, sample copy karna nahi.**

Hal ka dhaancha:

```
read t -> for each round read n, k -> build an order of 1..n -> print it on 1 line
```

### Input ke sawaal

- Kitne rounds? **1 se 10^4 tak.**
- Kitne tiles? **Ek round me 2 se 10^5 tak,** aur **saare rounds milakar zyada se zyada 10^5 tiles.** To kul kaam aur kul output dono bounded hain.
- `k` kya hai? **1 se `n - 1` tak.** `k = 1` aur `k = n - 1` dono allowed hain, aur ye 2 extreme cases hain.

### Output ke sawaal

- Theek kya print karna hai? **Har round ki 1 line, `n` numbers, `1..n` ka permutation.**
- Kya jawab -1 ho sakta hai? **Nahi.** Har allowed `k` ka ek achha order hai. -1 hamesha reject hota hai.
- Kya jawab unique hai? **Lagbhag kabhi nahi.** Achhe order ko ulta karne se achha order milta hai (chhalaangein wahi hain, ulti padhi hui), aur har tile `x` ko `n + 1 - x` se badalne se bhi (har chhalaang apni lambai rakhti hai). Checker in sabko accept karta hai.
- Output kitna bada hai? Zyada se zyada 10^5 numbers, har ek 6 digits tak, 600 KB se kam. Use 1 string me banao aur ek baar print karo.

## Hal tak pahuncho

Chalo chhote rounds haath se solve karte hain, kyunki construction problems chhote cases par pattern dekh kar hi khulti hain.

**`n = 2`.** Sirf orders `1 2` aur `2 1` hain, lambai 1 ki 1 chhalaang ke saath. To `k = 1`, ekmaatra allowed value.

**`n = 3`.** 6 orders hain:

| order | chhalaangein | tarah |
|---|---|---|
| 1 2 3 | 1, 1 | 1 |
| 1 3 2 | 2, 1 | 2 |
| 2 1 3 | 1, 2 | 2 |
| 2 3 1 | 1, 2 | 2 |
| 3 1 2 | 2, 1 | 2 |
| 3 2 1 | 1, 1 | 1 |

`k = 1` ke liye order me chalo. `k = 2` ke liye chhalaang 2 chahiye, aur lambai 2 ki ekmaatra chhalaang tiles 1 aur 3 ke beech hai. To 1 aur 3 padosi hone chahiye, aur tile 2 ek end par baithta hai.

**`n = 4`.** `k = 1`: `1 2 3 4`. `k = 3`: har chhalaang alag honi chahiye, to chhalaangein theek 3, 2, 1 hain kisi order me. Chhalaang 3 sirf tiles 1 aur 4 ke beech hai, to wo padosi hain. `1 4` try karo, phir 4 se 2 ki chhalaang 2 par le jaati hai, phir 2 se 1 ki chhalaang 3 par: `1 4 2 3`. `k = 2`: 3-tile wala jawab `1 3 2` lo aur end me tile 4 jodo: `1 3 2 4`, chhalaangein 2, 1, 2, to 2 tarah.

**Example 1:** `n = 5, k = 2` → `1 3 2 4 5`.

**Kyun ye example?** Ye idea ke 2 hisse dikhata hai: ek chhota zig-zag `1 3 2` jo chhalaangein 2 aur 1 banata hai, aur phir ek seedhi walk `4 5` jo sirf chhalaang 1 dohraati hai. 2 se 4 ki chhalaang 2 hai, jo bhi pehle se use ho chuki hai.

**Example 2:** `n = 6, k = 5` → `1 6 2 5 3 4`.

**Kyun ye example?** `k = n - 1` sabse mushkil case hai: saari 5 chhalaangein alag honi chahiye, to wo theek `5, 4, 3, 2, 1` hain. Order row ke ek end se doosre end par koodta hai, beech ki taraf badhte hue. Yahan zig-zag har tile use karta hai, aur seedhi walk ke liye kuch nahi bachta.

**Example 3:** `n = 6, k = 1` → `1 2 3 4 5 6`.

**Kyun ye example?** `k = 1` doosra extreme hai. Sirf 1 chhalaang lambai allowed hai. Chhalaang 1 natural choice hai: row par chalo. (Kya wo 1 tarah koi doosri lambai ho sakti hai, jaise 2? `n = 6` ke liye nahi: tile 1 se 2 ki chhalaang 3 par jaati hai, phir 5 par, aur tiles 2, 4, 6 bina alag chhalaang ke kabhi nahi milte. Chhalaang 1 hamesha kaam karti hai.)

**Example 4:** `n = 7, k = 4` → `1 5 2 4 3 6 7`.

**Kyun ye example?** Yahan zig-zag `1 5 2 4 3` beech me, tile 3 par, khatam hota hai, aur wahan se tile 6 tak ki chhalaang ki lambai 3 hai, 1 nahi. Humein check karna hai ki ye "jod" wali chhalaang nayi lambai nahi banati. Nahi banati: 3 zig-zag ki chhalaangon `4, 3, 2, 1` me se ek hai.

Haath se chalaane ke observations:

- **Lambai `d` ki chhalaang ko `d` door 2 tiles chahiye.** Sabse lambi chhalaang, `n - 1`, sirf tiles 1 aur `n` ke beech hai.
- **Row par order me chalne se sirf chhalaang 1 milti hai.** To extra tiles end me bina nayi tarah ke jod sakte hain, jab tak har nayi chhalaang pehle se maujood lambai ho.
- **Ek end se doosre end par koodna aur beech ki taraf badhna har lambai ek baar deta hai.** Tiles `1..m` par order `1, m, 2, m - 1, 3, ...` ki chhalaangein `m - 1, m - 2, ..., 1` hain.
- **To: zig-zag theek `k + 1` tiles par use karo** taaki `k` lambaiyan `k, k - 1, ..., 1` banein, phir bache hue tiles order me chalo.

**Pehle ek galat mod.** Pehla natural idea hai chhalaangein `1, 2, 3, ..., k` seedhe banana, har baar daayen jaakar: `1, 2, 4, 7, 11, ...`, pehle 1 jodo, phir 2, phir 3. Ye `k` alag chhalaangein banata hai, par tiles tezi se door bhaagte hain: `k` chhalaangon ke baad hum tile `1 + k(k + 1)/2` par hain. `n = 6, k = 5` ke liye wo tile 16 hai, aur row 6 par khatam hoti hai. **Par ye galat jawab deta hai!** Jab fit ho bhi jaaye, chhode gaye tiles par bhi jaana hai, aur un par jaane se nayi chhalaangein banti hain. **Seekh: jab chhoti jagah me bahut si alag lambaiyan chahiye, hamesha aage jaane ki jagah aage-peeche jao. Zig-zag usi chhoti row ko dobara use karta hai.**

**Ek doosra galat mod.** Zig-zag ke baad koi bache tiles door wale end se chalta hai: `n, n - 1, ..., k + 2`. `n = 8, k = 2` ke liye zig-zag `1 3 2` hai, phir `8 7 6 5 4`. Chhalaangein `2, 1, 6, 1, 1, 1, 1` hain: 2 se 8 ki chhalaang nayi lambai 6 hai, aur humein 3 tarah milti hain. **Par ye galat jawab deta hai!** **Seekh: construction ke 2 hisson ka jod hi wo jagah hai jahan wo tootta hai. Hamesha wo chhalaang check karo jahan ek hissa khatam hota hai aur agla shuru.**

### Brute force

Sabse seedha sahi program orders ek ek karke try karta hai: `1..n` ke permutations banao, har ek ki `n - 1` chhalaangein nikaalo, set se tarah gino, aur pehle order par ruko jisme theek `k` tarah hain.

```
for each permutation p of 1..n:
    kinds = size of { |p[i] - p[i+1]| : i = 1..n-1 }
    if kinds == k: print p, stop
```

Ye saaf taur par sahi hai: ye har sambhav order dekhta hai, aur hum jaante hain ki ek achha order hai. Par `n!` permutations hain. `n = 10` ke liye ye 3,628,800 orders hain, har ek me 9 chhalaangein check karni hain, Python me pehle se dheema. `n = 12` ke liye lagbhag `4.8 · 10^8` orders. `n = 10^5` ke liye us number me 450,000 se zyada digits hain. Brute force sirf helper ki tarah achha hai: ye `n ≤ 8` wale har round par hamara construction check karta hai aur wo order dhoondhta hai jo sorted order me pehle aata hai.

Barbaadi kahan hai? Brute force dhoondhta hai, jabki problem sirf banane ko kehti hai. Chhote cases se hum pehle se jaante hain ki achha order kaisa dikhta hai, to use seedhe likh sakte hain.

### Optimal

**Construction.** Round `(n, k)` ke liye:

1. **Tiles `1..k + 1` par zig-zag:** tiles baari baari neeche wale end aur upar wale end se lo: `1, k + 1, 2, k, 3, k - 1, ...` jab tak 2 ends mil na jaayein.
2. **Phir baaki order me:** `k + 2, k + 3, ..., n`.

2 pointers ke saath likha hua, `lo = 1` aur `hi = k + 1`:

```
lo = 1, hi = k + 1
while lo <= hi:
    append lo, lo += 1
    if lo <= hi: append hi, hi -= 1
for v = k + 2 .. n: append v
```

**Ye permutation kyun hai.** Zig-zag `1` se `k + 1` tak har tile theek ek baar leta hai: 2 pointers ek doosre ki taraf badhte hain aur cross hote hi rukte hain, aur har step ek pointer ke neeche wala tile leta hai. Doosra hissa `k + 2` se `n` tak har tile ek baar leta hai. 2 ranges overlap nahi karti aur milkar `1..n` cover karti hain. Kyunki `k ≤ n - 1`, humare paas `k + 1 ≤ n` hai, to zig-zag ko kabhi `n` se aage ka tile nahi chahiye.

**Zig-zag theek chhalaangein `k, k - 1, ..., 1` kyun banata hai.** Pehli kuch chhalaangein dekho: 1 se `k + 1` tak `k` hai; `k + 1` se 2 tak `k - 1` hai; 2 se `k` tak `k - 2` hai; `k` se 3 tak `k - 3` hai. Har chhalaang 2 pointers ke beech jaati hai, aur har chhalaang ke baad ek pointer 1 kadam andar aata hai, to unke beech ki doori theek 1 ghatti hai. Zig-zag `k + 1` tiles rakhta hai, to `k` chhalaangein banata hai, aur wo `k, k - 1, ..., 1` hain: **`k` alag values, 1 se `k` tak har lambai.**

**Baaki hissa nayi tarah kyun nahi jodta.** `k + 2, k + 3, ..., n` ke andar ki chhalaangein sab 1 hain, aur 1 pehle se set me hai. Check karne ko 1 aur chhalaang hai: jod, aakhri zig-zag tile `m` se `k + 2` tak. Aakhri zig-zag tile wahan hai jahan pointers mile, `1..k + 1` ke beech me. 2 baatein use baandhti hain: `m ≤ k + 1`, to jod wali chhalaang `k + 2 - m` kam se kam 1 hai; aur `k ≥ 2` ke liye aakhri tile tile 1 nahi hai (tile 1 pehle rakha jaata hai aur tile `k + 1` doosra), to `m ≥ 2` aur jod wali chhalaang zyada se zyada `k` hai. `k = 1` ke liye zig-zag `1 2` hai, `m = 2`, aur 3 tak jod wali chhalaang 1 hai. **Har case me jod wali chhalaang 1 aur `k` ke beech ki lambai hai, jo zig-zag pehle hi bana chuka hai.** To tarah theek `{1, 2, ..., k}` rehti hain, yaani `k` values.

**Zig-zag theek kahan khatam hota hai?** Exact tile jaanna faayde ka hai, kyunki jod wali chhalaang us par nirbhar hai. Jab `k` even hai, `k + 1` odd hai, neeche wala end aakhri tile rakhta hai, aur wo `m = k/2 + 1` hai; tab jod wali chhalaang `k + 2 - m = k/2 + 1` hai. Jab `k` odd hai, upar wala end aakhri tile rakhta hai, `m = (k + 3)/2`, aur jod wali chhalaang `(k + 1)/2` hai. `k = 4` ke liye zig-zag `1 5 2 4 3` 3 par khatam hota hai aur 6 tak jod wali chhalaang 3 hai; `k = 3` ke liye zig-zag `1 4 2 3` 3 par khatam hota hai aur 5 tak chhalaang 2 hai. Dono formulas 1 se `k` tak ka number dete hain, jo upar wali hi baat hai, ab exact value ke saath.

**Kabhi -1 kyun nahi.** Construction har `1 ≤ k ≤ n - 1` ke liye kaam karta hai. Aur `k` us range se bahar nahi ho sakta, kyunki chhalaang lambaiyan `1..n - 1` me hain aur kam se kam 1 chhalaang hai. To input ke har round ka jawab hai.

Chalo Example 4 chalaate hain, `n = 7, k = 4`. Zig-zag `1..5` par hai:

| step | lo | hi | rakha | chhalaang | ab tak tarah |
|---|---|---|---|---|---|
| 1 | 1 | 5 | 1 | - | {} |
| 2 | 2 | 5 | 5 | 4 | {4} |
| 3 | 2 | 4 | 2 | 3 | {3, 4} |
| 4 | 3 | 4 | 4 | 2 | {2, 3, 4} |
| 5 | 3 | 3 | 3 | 1 | {1, 2, 3, 4} |

Phir baaki: tile 6 (chhalaang `6 - 3 = 3`, pehle se hai) aur tile 7 (chhalaang 1, pehle se hai). Order `1 5 2 4 3 6 7` hai, 4 tarah ke saath.

Aur Sample 1, round 1, `n = 5, k = 2`: `1..3` par zig-zag `1 3 2` hai, chhalaangein 2 aur 1; baaki `4 5` hai, jod wali chhalaang `4 - 2 = 2` aur phir 1. Output `1 3 2 4 5`, 2 tarah, bilkul sample.

**Doosre achhe constructions.** Kyunki bahut se orders kaam karte hain, doosre sahi ideas bhi hain, aur kuch jaanna madad karta hai:

- **Pehle walk, aakhir me zig-zag:** `1, 2, ..., n - k - 1`, aur phir upar ke `k + 1` tiles par zig-zag, us block ke neeche wale end se shuru: `n - k, n, n - k + 1, n - 1, ...`. `n - k - 1` se `n - k` tak jod wali chhalaang 1 hai.
- **Mirror:** hamare order ke har tile `x` ko `n + 1 - x` se badlo. Har chhalaang apni lambai rakhti hai, to tarah nahi badalti.

Ye sab checker pass karte hain, aur inme se koi bhi "woh ek" jawab nahi hai. Checker ka matlab yahi hai.

**Checker kaise likhein.** Kyunki bahut se outputs sahi hain, judge text compare nahi kar sakta. Use property test karni hogi, aur yahi test apne construction ko check karne ka tareeka hai:

1. Round ke liye theek `n` tokens padho. Kam ho to error, aur aakhri round ke baad extra tokens bhi error hain.
2. Har token 1 se `n` tak ka integer hona chahiye.
3. Ek boolean array `seen[1..n]` use karo: agar koi tile do baar dikhe, reject. `n` tokens ke saath, sab range me aur koi dohraaya nahi, har tile theek ek baar aata hai.
4. `n - 1` chhalaangein nikaalo aur tarah gino, `1..n - 1` par ek aur boolean array se (ya set se). Reject karo jab tak ginti theek `k` na ho.

Ye sab har round me O(n) hai. Jo checker output par zyada bharosa kare (jaise, dohraaye tiles test na kare) wo `1 3 2 3 4` jaisa toota order accept kar lega, isliye har rule zaroori hai.

> **Note:** Hamara apna checker debugging tool bhi hai. Construction likho, phir `n ≤ 8` wale har round aur har `k` par checker chalao. Agar wo kabhi reject kare, order print karo aur jod dekho: is problem me har bug jo humne dekha, wahin rehta hai.

**Complexity ke dabbe.** Brute force O(n! · n) hai. Kya sorting ya search madad karega? Sort karne ko kuch nahi aur dhoondhne ko kuch nahi: construction ek formula hai. Har tile O(1) me ek baar rakha jaata hai, to ek round O(n) ka hai, aur kyunki `n` ka total zyada se zyada 10^5 hai, saare rounds milakar O(10^5). Isse behtar nahi kar sakte, kyunki `n` numbers print karne hi hain.

## Code likho

Jab 2 hisse aur jod saaf hon, code chhota hai. Pehle sanity checks:

- Kya zig-zag `1..k + 1` par chalta hai, `1..k` par nahi aur `1..n` par nahi?
- Kya 2 pointers theek cross hote hi rukte hain, taaki beech wala tile ek baar rakha jaaye?
- Kya doosra hissa `k + 2` se shuru hota hai, `k + 1` se nahi?
- Kya doosra hissa badhte order me hai, taaki jod wali chhalaang zyada se zyada `k` rahe?
- Kya line theek `n` numbers lambi hai?
- Kya output 1 string me banta hai aur ek baar print hota hai?

**C++.**

```cpp
vector<int> p;
int lo = 1, hi = k + 1;
while (lo <= hi) {
    p.push_back(lo);
    lo++;
    if (lo <= hi) {
        p.push_back(hi);
        hi--;
    }
}
for (int v = k + 2; v <= n; v++) p.push_back(v);
```

`p` theek `n` entries ke saath khatam hota hai: `k + 1` zig-zag se aur `n - k - 1` loop se. Values `int` me aati hain, kyunki wo zyada se zyada 10^5 hain.

**Java.**

```java
int[] p = new int[n];
int len = 0;
int lo = 1, hi = k + 1;
while (lo <= hi) {
    p[len++] = lo;
    lo++;
    if (lo <= hi) {
        p[len++] = hi;
        hi--;
    }
}
for (int v = k + 2; v <= n; v++) p[len++] = v;
```

Java me array shuru me hi `n` size ka banta hai, aur `len` ginta hai kitne tiles rakhe gaye. End me `len` `n` ke barabar hai; agar kabhi na ho, to program ya zeros chhod dega ya index error dega, jo off-by-one ka jaldi milne wala signal hai.

**Output ke baare me.** Kul milakar 10^5 numbers tak. C++ ek `string` me jodta hai aur ek baar print karta hai; Java `StringBuilder` aur 1 `System.out.print` use karta hai. Loop me number number `endl` ya `println` se print karna har baar flush karega aur time barbaad karega.

**Checker se test karo.** Construction ka stress test aam wale se thoda alag dikhta hai. Hum apna output brute force ke output se compare nahi kar sakte, kyunki 2 programs alag achhe orders print kar sakte hain. Iski jagah, apna program `n ≤ 8` wale har round aur har `k` par chalao, aur har output checker ko do. Isse un sizes ke saare 28 rounds cover hote hain aur neeche ke har bug ek saath pakde jaate hain. Brute force doosre tareeke se ab bhi kaam ka hai: wo confirm karta hai ki har round ka jawab hai, jo proof ka "koi -1 nahi" wala daawa hai.

[[code-tabs]]

Saare 5 programs ek hi plan follow karte hain: `t` padho, aur har round ke liye `1..k + 1` par 2-pointer zig-zag chalao, `k + 2..n` jodo, aur line output me daalo. C version `printf` se print karta hai, jo buffered hai aur yahan kaafi tez hai. JavaScript har round ka array spaces se join karta hai.

## Jaancho aur seekho

Chalo code Sample 1 par chalaate hain. Hum zig-zag ke dauran 2 pointers ko paas aate dekhte hain, aur phir bache tiles order me aate hain.

[[visual:k-gaps-dry-run]]

Round 1 `1 3 2` banata hai aur phir 4 aur 5 jodta hai. Round 2 poora zig-zag hai: `1 4 2 3`.

**Time complexity:** har round O(n), kyunki har tile O(1) kaam se ek baar rakha jaata hai. Saare rounds par ye O(n ka total) hai, zyada se zyada 10^5 steps, brute force ke `n!` orders ke saamne.

**Space complexity:** 1 round ke order ke liye O(n), plus output string.

Dilchasp observations:

- **Banao, dhoondho mat.** Brute force `n!` orders dhoondhta hai; construction 1 order likh deta hai. Chhote cases ne haath se pattern dikhaya.
- **Zig-zag ek standard tukda hai.** `1, m, 2, m - 1, ...` antar `m - 1, m - 2, ..., 1` deta hai. Ye bahut si construction problems me aata hai.
- **Har `k` mil sakta hai.** Yahan jawab kabhi -1 nahi. Ye prove karna hal ka hissa hai, koi detail nahi.
- **Jod construction todte hain.** Dono galat mod wahin fail hue jahan 2 hisse milte hain.
- **Symmetry muft jawab deti hai.** Ulta aur mirror saari chhalaang lambaiyan rakhte hain, to ek achha order 4 tak deta hai.

Humne kaise test kiya:

- Brute force ne, orders sorted order me try karke, `n ≤ 8` wala har round check kiya.
- 8 tiles ke liye 1 se 7 tak saare `k`, aur 4 tiles ke liye saare `k`.
- `n = 10^5` par `k = 1` aur `k = n - 1`, poore size par 2 extremes.
- 10 tiles ke 10^4 rounds, yaani bahut si chhoti lines, jo `t` rounds sahi padhna check karta hai.
- Chhota `k` aur bahut se bache tiles, jo bache tiles ulte rakhna pakadta hai.
- `n = 10^5` wale rounds, jo O(n^2) recount pakadte hain.

Aam galtiyan:

- `1..k` par zig-zag, jo sirf `k - 1` tarah deta hai.
- Bache tiles ghatte order me rakhna, jo jod par ek lambi nayi chhalaang jodta hai.
- Bache tiles `k + 1` se shuru karna, jo ek tile dohraata hai aur tile `n` chhod deta hai.
- Har naye tile ke baad saari chhalaangein dobara ginna, jo O(n^2) hai aur 10^5 par bahut dheema.
- Ye sochna ki output sample se match hona chahiye, aur use dobara banane me time lagana.

Is chapter ki related problems: `far-apart-neighbours` (aisa permutation jisme padosi kam se kam 2 se alag hon, padosi antar ka ek aur rule), `no-fixed-point-order` (`p[i] ≠ i` wala permutation, shift se bana) aur `k-inversions-order` (theek `k` inversions wala permutation, greedy se bana).

Interview follow-ups:

- **Agar `k` `n` ya zyada ho sakta?** Tab jawab -1 hai: sirf `n - 1` chhalaangein hain, aur unki lambaiyan `1..n - 1` me hain.
- **Agar chhalaangein theek `k` values len aur order tile `n` se shuru hona chahiye?** Hamare order ko mirror karo: tile `x` ban jaata hai `n + 1 - x`. Wo `n` se shuru hota hai aur har chhalaang rakhta hai.
- **Agar tiles ek circle me hote, to aakhri tile se pehle tak ki chhalaang bhi ginti?** Tab closing chhalaang `|p[n] - p[1]|` bhi `k` lambaiyon me se ek honi chahiye. Hamare order me wo aam taur par `n - 1` hai, tile `n` se waapas tile 1 tak, jo nayi lambai hai jab tak `k = n - 1` na ho. To construction badalna padega; chhote circles phir se haath se solve karna sahi pehla kadam hai.
- **Kitne orders me theek `n - 1` tarah hain?** Bade `n` ke liye 4 se kahin zyada; unhe ginna ek banane se bahut mushkil problem hai. Banana aasaan isi liye hai ki humein sirf 1 chahiye.

**Revision card:** `1..k + 1` par zig-zag `1, k + 1, 2, k, ...` chhalaangein `k, ..., 1` deta hai; phir order me `k + 2..n` sirf 1 aur `k` ke beech ki chhalaangein jodta hai; theek `k` tarah; O(n); kabhi -1 nahi; jod wali chhalaang check karo.

**Jab problem kahe koi bhi valid cheez print karo, 3 chhote cases haath se solve karo, aisa pattern dhoondho jo prove ho sake, aur apne construction ke jod checker se check karo, sample output se nahi.**
