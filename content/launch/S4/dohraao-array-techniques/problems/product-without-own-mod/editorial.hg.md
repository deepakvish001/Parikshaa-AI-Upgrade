## Samasya

**`n` gintiyan `a[1..n]` di hain. Har `i` ke liye `a[i]` ko chhod kar saari gintiyon ka product print karo, modulo `10^9 + 7`. Gintiyan 0 ho sakti hain, aur `n = 1` ke saath jawab 1 hai.**

```
Input:
5
3 1 4 2 5

Output:
40 120 30 60 24
```

Agar gaon 1 fair host kare, to kit gaon 2 se 5 me se har ek se 1 variety leti hai: `1 · 4 · 2 · 5 = 40` alag kits. Agar gaon 4 host kare, to ye `3 · 1 · 4 · 5 = 60` hai. Har jawab theek 1 gaon chhodta hai, host ko.

## Samasya samjho

Ye checkpoint problem hai, isliye koi tool nahi batata. Pehle pakka karo ki sawaal saaf hai.

- Ek row me `n` gaon hain, aur gaon `i` ke paas `a[i]` seed varieties hain.
- Host `i` ke liye guest kit har **doosre** gaon se 1 variety chunti hai. Product ke rule se alag kits ki ginti `a[1] · a[2] · ... · a[n]` hai, jisme factor `a[i]` chhoda gaya hai.
- Hume ye number **har** possible host ke liye chahiye, to output me `n` numbers hain.
- Numbers bahut bade ho jaate hain, to hum har ek ko modulo `10^9 + 7` print karte hain.

Ye raha Sample 2, jahan ek gaon ka seed bank khaali hai:

| host | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| a[host] | 2 | 7 | 0 | 3 | 5 |
| baakiyon ka product | 7 · 0 · 3 · 5 = 0 | 2 · 0 · 3 · 5 = 0 | 2 · 7 · 3 · 5 = 210 | 2 · 7 · 0 · 5 = 0 | 2 · 7 · 0 · 3 = 0 |

Jab gaon 3 host karta hai, to uska apna 0 chhoot jaata hai, aur jawab ek normal product hai, 210. Baaki har host ko gaon 3 se variety chahiye, jiske paas koi nahi, to unki ginti 0 hai.

**Story "host ko chhod kar har gaon" kyun use karti hai?** Kyunki ye ek asli ginti ka sawaal hai: jab 1 gaon host hai, to uske apne seeds guest kit ka hissa nahi hote. Aur isse edge cases natural ban jaate hain. 0 varieties wala gaon har us kit ko rok deta hai jiska wo hissa hai, par us kit ko nahi jahan wo khud host hai. Sirf 1 gaon wala fair aisi kit deta hai jisme kuch nahi, aur kuch na dene ka theek 1 tareeka hai.

> **Note:** Kisi bhi number ka na hona, yaani khaali product, 1 hai, 0 nahi. Yahi rule `2^0 = 1` aur khaali sum 0 banata hai: ye wo value hai jisse multiply karne par kuch nahi badalta. To `n = 1` ke saath jawab 1 hai, chahe `a[1] = 0` ho.

Hal ka dhaancha, hal jaane se pehle:

```
read n and a[1..n] -> 1 pass from the left, 1 pass from the right -> print n numbers on 1 line
```

### Input ke sawaal

- Kitne gaon? **1 se 5 · 10^4 tak.**
- Ek ginti kitni badi? **0 se 10^9 tak.** Ye 0 ho sakti hai, aur 1 bhi.
- Kya kai gintiyan 0 ho sakti hain? **Haan.** Tab har jawab 0 hai, kyunki har host zeros me se sirf 1 ko chhodta hai.
- Kya koi non-zero ginti `10^9 + 7` ka multiple ho sakti hai? **Nahi.** Har ginti `10^9 + 7` se chhoti hai, to modulo `10^9 + 7` me 0 hone wali akeli ginti khud 0 hai.

### Output ke sawaal

- Kitne numbers? **`n`, 1 line me, single spaces se alag.**
- Kaunsi range? **0 se `10^9 + 6`**, kyunki har ek modulo `10^9 + 7` liya jaata hai.
- Mod se **pehle** values kitni badi hoti hain? Ek single step `10^9 + 7` se chhote 2 numbers multiply karta hai, to product lagbhag `1.000000012 · 10^18` se chhota hai. Ye signed 64-bit integer me aata hai, jo lagbhag `9.22 · 10^18` tak rakhta hai, par 32-bit `int` me nahi. **To har product 64 bits me hona chahiye:** C++ me `long long`, Java me `long`.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Ye review problem hai, aur pehla kaam **pehchaanna** hai ki kaunsa tool fit hota hai. Chalo statement me clues padhte hain.

**Clue 1: "`a[i]` ko chhod kar sab", har `i` ke liye.** Position `i` ko chhod kar sab kuch 2 hisson me batta hai jo overlap nahi karte: `i` ke **left** me sab kuch, aur `i` ke **right** me sab kuch. Har `i` ke liye "`i` ke left me sab kuch" wale sawaalon ka jawab **prefix** array deta hai, aur "right me sab kuch" ka **suffix** array. Prefix sums chapter me humne ye sums ke saath kiya tha; yahan operation multiplication hai.

**Clue 2: "gintiyan 0 ho sakti hain".** Natural shortcut hai "sab kuch ek baar multiply karo, phir `a[i]` se divide karo". 0 ise tod deta hai: total 0 hai, aur 0 se divide nahi kar sakte. Ye clue kehta hai **koi division nahi**.

**Clue 3: "modulo `10^9 + 7`".** Zeros ke bina bhi, jo number pehle hi modulo `10^9 + 7` reduce ho chuka hai use divide karna seedha division nahi hai. `40 / 4` sachche product par kaam karta hai, par `x mod p` par `/` kachra deta hai. Division se bachne ki ek aur wajah.

**Clue 4: `n` `5 · 10^4` tak.** Har `i` ke liye baaki `n - 1` numbers multiply karna lagbhag `n^2 = 2.5 · 10^9` steps hai. Bahut slow; hume O(n) chahiye.

Chalo code karne se pehle chhote examples par idea haath se check karte hain.

**Example 1:** Sample 1, `3 1 4 2 5` → `40 120 30 60 24`.

**Kyun ye example?** Koi zero nahi, to division wala shortcut yahan kaam karega: total `120`, aur `120 / 3 = 40`, `120 / 1 = 120`, waghera. Ye left aur right hisse check karne ke liye achha hai, aur ginti `1` dikhati hai ki 1 ka factor chhodne se kuch nahi badalta.

**Example 2:** Sample 2, `2 7 0 3 5` → `0 0 210 0 0`.

**Kyun ye example?** Theek 1 zero. Zero wali jagah ka jawab 0 nahi hai: wo baaki sabka product hai. Yahi case "total ko `a[i]` se divide karo" ko todta hai.

**Example 3:** `6 0 9 0` → `0 0 0 0`.

**Kyun ye example?** 2 zeros. Har host unme se zyada se zyada 1 chhodta hai, to doosra zero hamesha product me hota hai. Saare jawab 0 hain.

**Example 4:** Sample 3, `1000000000 1000000000 1000000000` → `49 49 49`.

**Kyun ye example?** Har jawab `10^18` hai, jo `int` me nahi aata, aur `10^9 + 7` se kai guna bada hai. Kyunki `10^9 = (10^9 + 7) - 7`, value `10^9` `-7` ki tarah kaam karti hai, aur `(-7) · (-7) = 49`. Jo program `int` me multiply karta hai wo kuch aur print karta hai.

**Example 5:** `n = 1`, `8` → `1`.

**Kyun ye example?** Host hi akela gaon hai, to kit khaali hai. Koi factor hai hi nahi, aur khaali product 1 hai.

Chalo Example 1 haath se karte hain, host 1 se, aur har jawab ko uske left aur right hisse me baantte hain:

| host i | left hissa (i se pehle wale gaon) | right hissa (i ke baad wale gaon) | jawab |
|---|---|---|---|
| 1 | (kuch nahi) = 1 | 1 · 4 · 2 · 5 = 40 | 1 · 40 = 40 |
| 2 | 3 | 4 · 2 · 5 = 40 | 3 · 40 = 120 |
| 3 | 3 · 1 = 3 | 2 · 5 = 10 | 3 · 10 = 30 |
| 4 | 3 · 1 · 4 = 12 | 5 | 12 · 5 = 60 |
| 5 | 3 · 1 · 4 · 2 = 24 | (kuch nahi) = 1 | 24 · 1 = 24 |

Observations:

- **Har jawab left hissa guna right hissa hai.** Gaon `i` kisi bhi hisse me nahi hai, to wo theek ek baar chhoot jaata hai, bina division ke.
- **Left hisse har baar 1 factor se badhte hain.** Host `i + 1` ka left hissa = host `i` ka left hissa guna `a[i]`. Ye left se running product hai, prefix product.
- **Right hisse doosre end se har baar 1 factor se badhte hain.** Host `i - 1` ka right hissa = host `i` ka right hissa guna `a[i]`. Right se running product, suffix product.
- **Khaali hissa 1 hai.** Host 1 ke left me kuch nahi aur host `n` ke right me kuch nahi. Dono running products 1 se shuru karna unhe bina special case ke sambhaal leta hai, aur `n = 1` ke saath jawab `1 · 1 = 1` hai.
- **Zeros ko koi khaas dhyaan nahi chahiye.** Left ya right hisse ke andar ka zero us hisse ko 0 bana deta hai, jo sahi hai: wo gaon kit me hai. Position `i` par khud zero kisi hisse me nahi hai, jo bhi sahi hai.

**Pehle ek galat mod.** Sabse tez idea hai: "sab kuch `total` me multiply karo, phir `i` ka jawab `total / a[i]` hai". Example 1 par ye kaam karta hai: `120 / 3 = 40`, `120 / 4 = 30`. Example 2 par `total = 0`, aur host 3 ke liye program `0 / 0` compute karta hai, jo C++ aur Java me integers ke saath crash karta hai, aur Python me error deta hai. Agar tum ise "agar `a[i]` 0 hai, to 0 print karo" se bachao, to host 3 ko 0 milta hai. **Par ye galat jawab deta hai!** Host 3 ka jawab 210 hai. Aur ek doosri dikkat hai: 10^9 ke paas ki 5 · 10^4 gintiyon ke sachche total me lagbhag 450000 digits hain, to hume use modulo `10^9 + 7` rakhna padta hai, aur tab `/` ka koi matlab nahi. Modular inverses se tum mod wala hissa theek kar sakte ho, par zero kabhi nahi. **Seekh: jab element 0 ho sakta hai, to "ek ko chhod kar sab" total me se us ek ko hata kar nahi milta. Use 2 taraf se banao.**

**Doosra galat mod.** Koi running product banata hai par current gaon ko shaamil kar leta hai: `incl[i] = a[1] · ... · a[i]`. Phir `incl[i]` ko left hisse ki tarah use karta hai. Example 1 par host 1 ko 40 ki jagah `incl[1] · (right part) = 3 · 40 = 120` milta hai. **Seekh: theek tay karo ki har running value kya cover karti hai, "`i` se pehle" ya "`i` tak, use milakar", aur use array ke paas likh do. 1 factor ka farak 1 index ke farak ka product wala roop hai.**

### Brute force

Seedha tareeka definition follow karta hai: har host ke liye baaki saari gintiyan multiply karo.

```
for i = 1 .. n:
    p = 1
    for j = 1 .. n:
        if j != i: p = p * a[j] % MOD
    print p
```

Ye saaf taur par sahi hai, zeros sambhaalta hai (loop me zero `p` ko 0 bana deta hai, aur `a[i]` chhoot jaata hai) aur `n = 1` sambhaalta hai (andar ka loop kuch multiply nahi karta, `p = 1`). Ye har step ke baad `p` reduce rakhta hai, to 64-bit numbers ke saath kuch overflow nahi hota.

Ye kitna slow hai? `n` me se har host ke liye ye `n - 1` multiplications karta hai: `n = 5 · 10^4` par lagbhag `n^2 = 2.5 · 10^9` modular multiplications. Har ek pichhle ka intezaar karta hai, kyunki agle step ke liye `p` chahiye, aur 64-bit numbers ka modular multiplication kuch nanoseconds leta hai. C++ version aise test par 12 seconds se zyada chalta hai, 1 second ki limit ke saamne. Chhote tests ke liye ye badhiya checker hai.

Waste kahan hai? Hosts `i` aur `i + 1` apne lagbhag saare factors share karte hain. Host `i` ka left hissa, `a[i]` se guna hokar, host `i + 1` ke left hisse ka hissa ban jaata hai. Brute force use phenk deta hai aur dobara shuru karta hai.

### Optimal

Har left hissa aur har right hissa ek baar compute karo.

**Step 1: prefix products.** Code me 0-based indexes use karo, `a[0..n-1]`. Maan lo `pre[i]` modulo `MOD` `a[0] · ... · a[i - 1]` ka product hai, `i` se pehle wale gaon. Tab `pre[0] = 1` (gaon 0 se pehle kuch nahi) aur `pre[i + 1] = pre[i] · a[i] % MOD`.

**Step 2: suffix products, chalte-chalte.** `i` ko `n - 1` se neeche 0 tak ek running value `suf` ke saath chalao, `a[i + 1] · ... · a[n - 1]` ka product, `i` ke baad wale gaon. Ye 1 se shuru hota hai. Har `i` par pehle ise use karo, phir agle step ke liye isme `a[i]` multiply karo.

**Step 3: jodo.** `ans[i] = pre[i] · suf % MOD`, us pal liya hua jab `suf` abhi bhi sirf `i` ke baad wale gaon cover karta hai.

```
pre[0] = 1
for i = 0 .. n - 1: pre[i + 1] = pre[i] * a[i] % MOD
suf = 1
for i = n - 1 down to 0:
    ans[i] = pre[i] * suf % MOD
    suf = suf * a[i] % MOD
print ans
```

Chalo Example 1 chalaate hain, `a = 3 1 4 2 5` (0-based):

| i | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| a[i] | 3 | 1 | 4 | 2 | 5 | - |
| pre[i] | 1 | 3 | 3 | 12 | 24 | 120 |

Ab right se:

- `i = 4`: `suf = 1`. `ans[4] = 24 · 1 = 24`. Phir `suf = 1 · 5 = 5`.
- `i = 3`: `ans[3] = 12 · 5 = 60`. Phir `suf = 5 · 2 = 10`.
- `i = 2`: `ans[2] = 3 · 10 = 30`. Phir `suf = 10 · 4 = 40`.
- `i = 1`: `ans[1] = 3 · 40 = 120`. Phir `suf = 40 · 1 = 40`.
- `i = 0`: `ans[0] = 1 · 40 = 40`. Phir `suf = 40 · 3 = 120`.

Jawab `40 120 30 60 24` haath wali table se milte hain. Dhyaan do ki `pre[5] = 120` aur aakhri `suf = 120` total product hain, jo hume kabhi nahi chahiye.

Ab Example 2, `a = 2 7 0 3 5`:

- `pre = 1, 2, 14, 0, 0, 0`. Jaise hi index 2 ka zero multiply hota hai, baad ka har prefix 0 hai.
- Right se: `i = 4`: `ans = pre[4] · 1 = 0`, `suf = 5`. `i = 3`: `ans = 0 · 5 = 0`, `suf = 15`. `i = 2`: `ans = pre[2] · 15 = 14 · 15 = 210`, `suf = 15 · 0 = 0`. `i = 1`: `ans = 2 · 0 = 0`. `i = 0`: `ans = 1 · 0 = 0`.

Index 2 par left hissa `pre[2] = 14` zero se theek pehle rukta hai, aur right hissa `15` uske theek baad shuru hota hai. Zero har doosre host me use hota hai aur kisi aur me nahi, jo theek story ka rule hai.

**Ek tasveer jo madad karti hai.** Gaon ki row ke saath chalte 2 helpers socho. Pehla left end se ek slate ke saath shuru karta hai jis par 1 likha hai, aur har gaon par slate ki value us gaon ke card par likhta hai, phir slate ko us gaon ki ginti se multiply karta hai. Doosra right end se yahi karta hai. Jab dono guzar jaate hain, to har card par 2 numbers hote hain: gaon se pehle kya aaya aur uske baad kya aaya. Unhe multiply karo aur card jawab dikhata hai. Koi helper kisi gaon ko kabhi do baar nahi dekhta, aur kisi ko kabhi koi factor mitaana nahi padta, jo division hamare liye akela kaam kar sakta tha. Code theek yahi hai, bas doosra helper doosra number likhne ki jagah turant multiply kar deta hai.

Aur Example 4, teen baar `10^9`, mod ko kaam karte dikhata hai: `pre[1] = 10^9`, `pre[2] = 10^18 % (10^9 + 7) = 49`. Product `10^9 · 10^9` `%` se pehle 64 bits me compute hona chahiye. 32 bits me wo `%` ka mauka aane se bahut pehle wrap ho jaata.

> **Note:** `% MOD` **har** multiplication ke baad lo, end me ek baar nahi. Tab dono factors `10^9 + 7` se chhote hain, to unka product lagbhag `1.000000012 · 10^18` se chhota hai aur 64 bits me aata hai. Ek ke baad ek teen factors, `pre[i] * a[i] * suf`, fit nahi honge, isliye code reduce kiye bina kabhi 3 numbers multiply nahi karta.

**C++.**

```cpp
const long long MOD = 1000000007LL;
vector<long long> pre(n + 1, 1);
for (int i = 0; i < n; i++) pre[i + 1] = pre[i] * a[i] % MOD;
vector<long long> ans(n);
long long suf = 1;
for (int i = n - 1; i >= 0; i--) {
    ans[i] = pre[i] * suf % MOD;
    suf = suf * a[i] % MOD;
}
```

`a`, `pre` aur `suf` sab `long long` hain, to har product 64-bit product hai. Agar `a` `vector<int>` hota, to `pre[i] * a[i]` phir bhi 64 bits me compute hota, kyunki ek side `long long` hai, par `suf * a[i]` dono `int` hone par overflow karta. Sab kuch 64-bit rakhna shak hi khatam kar deta hai.

**Java.**

```java
final long MOD = 1000000007L;
long[] pre = new long[n + 1];
pre[0] = 1;
for (int i = 0; i < n; i++) pre[i + 1] = pre[i] * a[i] % MOD;
long[] ans = new long[n];
long suf = 1;
for (int i = n - 1; i >= 0; i--) {
    ans[i] = pre[i] * suf % MOD;
    suf = suf * a[i] % MOD;
}
```

`new long[n + 1]` zeros se bhara shuru hota hai, to `pre[0] = 1` haath se set karna padta hai; ise bhoolna har jawab ko 0 bana deta hai. Java me `2^31 - 1` paar karne wala `int` product chupchaap wrap ho jaata hai, to `int[] pre` wala version bina kisi error ke galat numbers print karta hai.

**Ye sahi kyun hai?** Host `i` ke liye `pre[i]` gaon `0..i-1` ka product hai aur, jis pal hum use use karte hain, `suf` gaon `i+1..n-1` ka product hai. Saath milkar ye `i` ko chhod kar saare gaon hain, har ek ek baar. Har multiplication ke baad modulo `MOD` reduce karna aakhri remainder nahi badalta, kyunki `(x · y) mod p = ((x mod p) · (y mod p)) mod p`. Zeros aur khaali hisse definition se hi aa jaate hain, bina special cases ke.

**Kya hum array `pre` bacha sakte hain?** Haan: prefix products seedhe `ans` me likho, phir right se chalo aur `ans[i]` ko `suf` se multiply karo. Isme output ke alawa O(1) extra space lagta hai. Explanation me hum `pre` rakhte hain kyunki wo 2 hisse saaf dikhata hai.

**Complexity ke dabbe.** Brute force O(n^2) hai. Behtar kya ho sakta hai? Sorting laagu nahi hoti: gaon `i` ka jawab position `i` par hi rehna chahiye. Sliding window fixed length ka block rakhti hai, par hamara "`i` ko chhod kar sab" 2 blocks hain jinki length badalti hai. Prefix aur suffix arrays har `i` ke liye "`i` se pehle sab kuch" aur "`i` ke baad sab kuch" kul O(n) me dete hain, jo theek hume chahiye. O(n) se behtar nahi ho sakta, kyunki hume `n` numbers padhne aur `n` jawab print karne hain.

## Code likho

Code chhota hai, to details check karo. Pehle sanity checks:

- Kya `pre` ka size `n + 1` hai, `pre[0] = 1` ke saath (0 nahi)?
- Kya `pre[i]` `i` se **pehle** wale gaon cover karta hai, `i` ko shaamil kiye bina?
- Kya `suf` 1 se shuru hota hai, aur kya `a[i]` multiply hone se **pehle** use hota hai?
- Kya har product 64-bit hai, aur kya har ek ke baad `% MOD` lagta hai?
- Kya kahin koi division nahi, aur 0 ke liye koi special case nahi?
- Kya `n = 1` 1 print karta hai?
- Kya jawab 1 line me, single spaces se alag, print hote hain?

**Input aur output size ke baare me.** 10 digits tak ke `5 · 10^4` tak numbers aate hain, aur 10 digits tak ke `5 · 10^4` numbers jaate hain, har taraf lagbhag 550 KB. C++ `ios::sync_with_stdio(false)` use karta hai aur output 1 string me banata hai; Java `In` class aur `StringBuilder` use karta hai. JavaScript ko dhyaan rakhna hai: uske normal numbers 64-bit floats hain, sirf lagbhag `9 · 10^15` tak exact, aur hamare products `10^18` tak jaate hain. Isliye JavaScript reference gintiyon aur products ke liye `BigInt` use karta hai.

**Brute force se test karo.** Ek chhota script jo `n` 8 tak aur 0 se 3 tak values (taaki zeros aam hon) ke random arrays banata hai, dono chalata hai, aur pehle farak par rukta hai, division bug aur inclusive-prefix bug kuch hi koshishon me pakad leta hai. Wo `int` overflow nahi pakdega, kyunki chhoti values chhote products deti hain; uske liye jaan-boojh kar `10^9` ke paas ki values chahiye, isiliye Sample 3 me wo hain.

[[code-tabs]]

C++ aur Java code step by step milte hain: `n` aur gintiyan padho, left se `pre` bharo, right se `suf` ke saath chalo, aur jawab 1 line me print karo. C version `long long` arrays aur 1 buffer me `sprintf` ke saath wahi karta hai. JavaScript version wahi algorithm hai, `1n` aur `1000000007n` jaisi `BigInt` values ke saath.

## Jaancho aur seekho

Chalo code Sample 1 par chalaate hain. Hum left se prefix products badhte dekhte hain, phir right se har jawab `pre[i]` guna running suffix ki tarah banta dekhte hain.

[[visual:seed-kit-dry-run]]

Prefix products 1, 3, 3, 12, 24, 120 hain, aur jawab right se 24, 60, 30, 120, 40 ki tarah nikalte hain.

**Time complexity:** O(n): left se 1 pass aur right se 1 pass, har gaon par 1 ya 2 modular multiplications. `n = 5 · 10^4` ke liye ye lagbhag `1.5 · 10^5` multiplications hain, brute force ke `2.5 · 10^9` ke saamne.

**Space complexity:** `pre` aur jawabon ke liye O(n). Jaisa upar dikhaya, `pre` answer array ke andar reh sakta hai, to extra space O(1) ho sakta hai.

Dilchasp observations:

- **"`i` ko chhod kar sab" = `i` ka left + `i` ka right.** Ye split har us operation ke liye kaam karta hai jo order me kiya ja sake: sum, product, maximum, minimum, XOR, gcd. Inme se sirf kuch "total minus `a[i]`" se undo ho sakte hain; 2 taraf wala tareeka sabke liye kaam karta hai.
- **Khaali product 1 hai.** `pre[0]` aur `suf` ko 1 se shuru karna pehla host, aakhri host aur `n = 1` bina `if` ke sambhaal leta hai.
- **Zeros jawab ki shakal tay karte hain.** Koi zero nahi: saare jawab non-zero ho sakte hain. 1 zero: sirf zero wala host non-zero ho sakta hai. 2 ya zyada zeros: saare jawab 0 hain.
- **Har multiplication ke baad reduce karo.** `10^9 + 7` se chhote 2 numbers ka product `1.1 · 10^18` se chhota hai, 64 bits me safe; 3 ka nahi.
- **Modulo `10^9 + 7` me `10^9` hai `-7`.** Isiliye Sample 3 49 print karta hai. Aisi values haath se check karna modular code test karne ka tez tareeka hai.

Humne kaise test kiya:

- Brute force ne, har host ke liye baaki sab multiply karke, har chhota test check kiya.
- Theek 1 zero, random jagah par, pehle gaon par ya aakhri gaon par, total ko `a[i]` se divide karne ko pakadta hai.
- 2 ya zyada zeros, aur saare zeros, check karte hain ki har jawab 0 hai.
- `n = 1` (ginti 8 ke saath aur ginti 0 ke saath) aur `n = 2` khaali product check karte hain.
- `10^9` ke paas ki gintiyan `int` me rakhe products pakadti hain.
- Har sample gaon `i` ko shaamil karne wale prefix ko pakadta hai.
- 5 · 10^4 gaon O(n^2) brute force ko pakadte hain.

Aam galtiyan:

- Total product ko `a[i]` se divide karna, jo zeros par aur reduce kiye numbers par fail hota hai.
- Left hisse ki tarah `pre[i + 1]` (ya `a[i]` samet prefix) use karna.
- `pre[0]` ya `suf` ko 1 ki jagah 0 se shuru karna.
- 32-bit `int` me multiply karna, ya `% MOD` lene se pehle 3 numbers multiply karna.
- `n = 1` ke liye 0 print karna, ya 0 varieties wale host ko 0 jawab maan lena.
- `ans[i]` ke liye use karne se pehle `suf` ko `a[i]` se update karna, jo gaon `i` ko uske apne jawab me daal deta hai.

Is chapter ke related problems: `k-switch-flips-all-on` (ek aur walk jahan running value dohraye kaam ki jagah leti hai), `all-stretch-totals-sum` (har element ka contribution uske left aur right se gina jaata hai) aur `farthest-cheaper-earlier-day` (prefix minimum suffix maximum ke saath).

Interview follow-ups:

- **Agar extra array use nahi kar sakte, sirf output array?** Output ko prefix products se bharo, phir 1 running variable ke saath right se chalo. O(1) extra space.
- **Agar gintiyan negative ho sakti hain aur koi modulus nahi?** Wahi 2 passes kaam karte hain; big-number type use karo, ya dhyaan do ki products 64 bits overflow kar sakte hain.
- **Agar sawaalon ke beech 1 ginti badalti hai, aur tumhe har baar 1 jawab print karna hai?** Prefix arrays purane ho jaate hain. Products ka segment tree rakho; "`i` ko chhod kar sab" `i` se pehle wali range aur `i` ke baad wali range ka product hai, har ek O(log n).
- **Agar sawaal "`l` se `r` tak ke block ko chhod kar sab" ho?** Wahi idea: `pre[l]` guna `r + 1` se suffix product, is baar suffix ko array ki tarah store karke.
- **Agar operation product ki jagah sum ho?** Tab "total minus `a[i]`" kaam karta hai, kyunki subtraction addition ko negatives ke saath bhi undo karta hai. Jab 0 allowed ho to product ka koi safe undo nahi, isiliye 2 taraf wala tareeka general tool hai.

**Revision card:** `pre[0] = 1`, `pre[i + 1] = pre[i] · a[i] % MOD`; right se `ans[i] = pre[i] · suf % MOD`, phir `suf = suf · a[i] % MOD`, `suf` 1 se shuru; O(n); 64-bit products, har ek ke baad reduce; kabhi divide mat karo; `n = 1` 1 print karta hai.

**"Is ek ko chhod kar sab" matlab "isse pehle sab" jodo "iske baad sab" ke saath: dono taraf ek baar banao, aur tumhe kabhi aisa operation undo nahi karna padega jo undo ho hi nahi sakta.**
