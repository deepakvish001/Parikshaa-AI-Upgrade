## Samasya

**Use wale numbers `a[1] < a[2] < ... < a[n]` diye hain. `q` sawaalon ke jawab do: `k`-th sabse chhota positive number kaunsa hai jo list me nahi?**

```
Input:
4 3
2 3 7 10
1
3
7

Output:
1
5
11
```

Khaali numbers 1, 4, 5, 6, 8, 9, 11, 12, aur aage hain. 1st khaali number 1 hai, 3rd 5 hai, aur 7th 11 hai, jo use wale aakhri number ke bhi paar hai.

## Samasya samjho

Turant code par mat koodo. Chalo Sample 1 ki number line banaate hain aur mark karte hain ki kya use me hai aur kya khaali.

| number | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| state | free | used | used | free | free | free | used | free | free | used | free | free |
| free so far | 1 | 1 | 1 | 2 | 3 | 4 | 4 | 5 | 6 | 6 | 7 | 8 |

Sawaal "`k`-th khaali number" ka matlab hai: number line par 1 se chalo aur us number par ruko jahan kisi khaali number par "free so far" pehli baar `k` banta hai. `k = 3` ke liye wo 5 hai. `k = 7` ke liye 11.

List chhoti hai (10^5 numbers tak), par number line lambi hai: use wale numbers 10^12 tak jaate hain, aur `k` bhi. **Hum number line par nahi chal sakte.** Hum sirf list ke saath kaam kar sakte hain.

To chalo khud list ko dekhte hain aur use wale har number ke liye poochhte hain, "isse neeche kitne khaali numbers hain?" 0-based index `i` ke saath `a[i]` lo:

- `a[i]` se neeche `a[i] - 1` positive numbers hain: `1, 2, ..., a[i] - 1`.
- Unme se theek `i` use me hain: `a[0], ..., a[i - 1]`, kyunki list strictly badhti hai.
- To **`a[i]` se neeche `miss(i) = a[i] - i - 1` khaali numbers hain.**

Sample 1 ke liye:

| i | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| a[i] | 2 | 3 | 7 | 10 |
| miss(i) = a[i] - i - 1 | 1 | 1 | 4 | 6 |

Number line se check karo: 7 se neeche khaali numbers 1, 4, 5, 6 hain, yaani 4. 10 se neeche 1, 4, 5, 6, 8, 9 hain, yaani 6. Formula number line ko dekhe bina hi kaam karta hai.

> **Note:** Jab problem un cheezon ki baat kare jo list me **nahi** hain, to unhe un cheezon se gino jo list me **hain**. "Index `i` se pehle kitne gayab hain" ek aisa number hai jo sirf `a[i]` aur `i` se nikalta hai, aur wo anant number line ke sawaal ko ek chhote array ke sawaal me badal deta hai.

Hal ka dhaancha, hal jaane se pehle:

```
read n, q and a[0..n-1] -> for each k, find where the k-th free number falls among the used numbers -> print it
```

### Input ke sawaal

- Kitne use wale numbers? **1 se 10^5 tak.**
- Kitne sawaal? **1 se 10^5 tak.**
- Numbers aur `k` kitne bade? **10^12 tak.** Ye `2,147,483,647` se bahut upar hai, to **har jagah 64-bit**: C++ me `long long`, Java me `long`.
- Kya list sorted hai? **Haan, strictly badhti,** to koi number repeat nahi hota.
- Kya list 1 se upar shuru ho sakti hai? **Haan.** Tab 1 khaali hai, aur `a[0]` se pehle kai khaali numbers aa sakte hain.
- Kya `k` aakhri number ke neeche ki khaali ginti se bada ho sakta hai? **Haan.** Tab jawab poori list ke paar hai.

### Output ke sawaal

- Kitni lines? **Har sawaal ki 1, `q` lines.**
- Jawab kitna bada ho sakta hai? Zyada se zyada `k + n`, yaani `10^12 + 10^5` tak. **Phir se 64 bits.**
- Kya jawab use wala number ho sakta hai? **Kabhi nahi.** Paribhasha se wo khaali hai. Isse kisi bhi program ka jaldi check milta hai: agar wo kabhi list ka number print kare, to wo galat hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch sawaal haath se hal karte hain.

**Example 1:** Sample 1, `a = 2 3 7 10`, `k = 1, 3, 7` → `1`, `5`, `11`.

**Kyun ye example?** 3 jawab 3 alag jagah padte hain: use wale pehle number se pehle, beech ke ek gap me, aur use wale aakhri number ke baad. Har hal ko saare 3 sambhaalne hain.

**Example 2:** Sample 2, `a = 1 2 3 4 5`, `k = 1, 4` → `6`, `9`.

**Kyun ye example?** List ke andar kuch khaali nahi: har `i` ke liye `miss(i) = 0`. Har jawab ant ke paar hai, to ye search ka "kabhi true nahi" case check karta hai.

**Example 3:** Sample 3, `a = 999999999999 1000000000000`, `k = 999999999998, 999999999999, 1000000000000` → `999999999998`, `1000000000001`, `1000000000002`.

**Kyun ye example?** Har number 2^31 se upar hai, to 32-bit program padhte waqt hi fail hota hai. Isme `k` theek `miss(0)` ke barabar bhi hai, jahan jawab `a[0]` ke theek neeche wala number hai.

**Example 4:** `a = 3 5 9`, `k = 2, 3, 5` → `2`, `4`, `7`.

**Kyun ye example?** Yahan `miss = 2, 3, 6` hai, aur poochhe gaye `k` `miss(0)` aur `miss(1)` ke barabar hain, aur `a[2]` se pehle wale gap me padte hain. Ye search me `>=` banaam `>` ka test hai, aur `miss` me off-by-one galtiyon ka.

Chalo index 0 se shuru karte hain aur Example 1 haath se hal karte hain, par is baar list se, number line se nahi.

- `k = 1`: `miss(0) = 1 >= 1`. To `a[0] = 2` se neeche hi kam se kam 1 khaali number hai. Jawab 2 se neeche hai, aur usse neeche koi use wala number nahi: jawab 1st khaali number hai jisse pehle 0 use wale numbers hain, `1 + 0 = 1`.
- `k = 3`: `miss(0) = 1 < 3`, `miss(1) = 1 < 3`, `miss(2) = 4 >= 3`. To 3rd khaali number `a[2] = 7` se neeche hai par `a[1] = 3` se upar. Usse neeche 2 use wale numbers hain (2 aur 3), to jawab `3 + 2 = 5` hai. Check: khaali numbers 1, 4, 5. Haan.
- `k = 7`: `miss(0..3) = 1, 1, 4, 6`, saare 7 se neeche. To 7th khaali number use wale aakhri number se upar hai, saare 4 use wale numbers usse neeche: `7 + 4 = 11`.

Observations:

- **`miss(i)` kabhi kam nahi hota.** Use wala agla number kam se kam 1 bada hai: `a[i + 1] >= a[i] + 1`, to `miss(i + 1) = a[i + 1] - i - 2 >= a[i] - i - 1 = miss(i)`. Aur saaf kahein to wo theek `a[i]` aur `a[i + 1]` ke beech ke gap ke size jitna badhta hai.
- **To "`miss(i) >= k`" false, false, ..., true, true hai.** Ye first-true sawaal hai, is poore chapter ka pattern.
- **First true index `i` batata hai ki jawab se neeche kitne use wale numbers hain.** Theek `i`: `a[0], ..., a[i - 1]`.
- **`i` pata ho to jawab `k + i` hai.** Numbers `1..v` me `k` khaali aur `i` use me hain, to `v = k + i`.
- **Agar koi index true nahi, `i = n`.** Saare `n` use wale numbers jawab se neeche hain, aur wo `k + n` hai.

**`k + i` sach me `k`-th khaali number kyun hai?** Maan lo `i` pehla index hai jiska `miss(i) >= k`, aur `v = k + i`. Kyunki `miss(i - 1) < k` (ya `i = 0`), hume milta hai `a[i - 1] - i < k`, to `a[i - 1] < k + i = v`. Kyunki `miss(i) >= k`, hume milta hai `a[i] - i - 1 >= k`, to `a[i] >= v + 1 > v`. To `v` strictly `a[i - 1]` aur `a[i]` ke beech baitha hai: wo khaali hai, aur usse neeche theek `i` use wale numbers hain. Tab `v` tak ke khaali numbers `v - i = k` hain, aur aakhri khud `v`: `v` `k`-th khaali number hai. Jab `i = n`, sirf pehla hissa chahiye, aur wo usi tarah sach hai.

**Pehle ek galat raasta.** Ye sochna aasaan hai ki "`a[i]` se neeche `a[i] - i` khaali numbers hain": numbers ki ginti minus use walon ki ginti. Chalo Example 4, `a = 3 5 9`, `k = 3` par try karte hain. Wo formula `3, 4, 7` deta hai; kam se kam 3 wala pehla index `i = 0` hai, to jawab `3 + 0 = 3`. **Lekin ye galat jawab hai!** 3 use me hai; 3rd khaali number 4 hai. `a[i]` se neeche ke numbers `a[i] - 1` hain, `a[i]` nahi: `a[i]` khud apne se neeche nahi. **Seekh: jab koi formula "pehle kitne" ginta hai, use sabse chhote case par haath se test karo. Index 0 par `a = 3` ke liye neeche ke numbers 1 aur 2 hain, to 2 khaali numbers, `3 - 0 - 1`.**

**Ek doosra galat raasta.** Hum first-true template ek pichhle problem se copy karte hain jahan jawab array ka index tha, to `ans = n - 1` se shuru karte hain, "aakhri index". Example 1 par, `k = 7`, kuch true nahi, `ans` 3 rehta hai, aur hum `7 + 3 = 10` print karte hain. **Lekin ye galat jawab hai!** 10 use me hai; jawab 11 hai. First-true search ka default wo hona chahiye jo jawab hota hai jab test kabhi true nahi. Yahan "kabhi true nahi" ka matlab hai saare `n` numbers jawab se neeche hain, to default `n` hai. **Seekh: first true ka default aadat nahi, matlab ka hissa hai. Poochho "agar koi index pass na ho to?" aur jawab kahani se do.**

**Ek teesra galat raasta.** Hum sab kuch `int` me likhte hain. Java me `Integer.parseInt("999999999999")` throw karta hai, aur program Sample 3 par crash ho jaata hai. C++ me 10^12 ko `int` me padhna fail hota hai aur kachra chhod deta hai. Jab inputs fit bhi hon, `k + i` overflow ho sakta hai: neeche 5 use wale numbers ke saath `k = 2147483647` `2147483652` deta hai, `int` range ke paar. **Seekh: types chunne se pehle limits dekho. 10^12 ka matlab numbers, `k`, `miss` aur jawab, sab ke liye 64 bits.**

### Brute force

Seedha tareeka kahani ke saath chalta hai: numbers 1, 2, 3, ... gino aur use walon ko chhodo, jab tak `k` khaali numbers na dikh jaayein.

```
for each k:
    v = 0, seen = 0, i = 0
    while seen < k:
        v = v + 1
        if i < n and a[i] == v: i = i + 1     (v is in use)
        else: seen = seen + 1                  (v is free)
    print v
```

Ye saaf taur par sahi hai, par iski keemat khud jawab hai: har sawaal par lagbhag `k + n` steps. `k = 10^12` ke saath ek akela sawaal `10^12` steps leta hai, jo kai minute hain. Akela Sample 3 hi iske liye bahut dheema hai.

Ek zyada samajhdaar brute force number line ki jagah list par chalta hai: `i = 0, 1, 2, ...` ke liye pehle `i` par ruko jahan `a[i] - i - 1 >= k`, aur `k + i` (ya `k + n`) print karo. Ye har sawaal par O(n) hai, aur isi se hum chhote tests check karte hain. Par `n = q = 10^5` ke saath ye `10^10` steps hain, abhi bhi bahut dheema.

Barbaadi kahan hai? Samajhdaar brute force "`miss(i) >= k`" ko left se har `i` par test karta hai, par wo test false, false, ..., true, true hai. Aise dhaanche wale test ko 10^5 indexes par 10^5 nahi, sirf lagbhag 17 baar dekhna chahiye.

### Optimal

Har `k` ke liye first-true template se pehla `i` dhoondho jahan `a[i] - i - 1 >= k`, default `n` ke saath, aur `k + i` print karo.

```
lo = 0, hi = n - 1, ans = n
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if a[mid] - mid - 1 >= k: ans = mid, hi = mid - 1
    else: lo = mid + 1
print k + ans
```

Hum kabhi `miss` array nahi banaate. Value `a[mid] - mid - 1` tab nikaali jaati hai jab search `mid` ko dekhti hai, jo O(1) hai.

Chalo Example 4, `a = 3 5 9` (`miss = 2, 3, 6`), par chalte hain:

- `k = 2`: `lo = 0, hi = 2`. `mid = 1`: `5 - 1 - 1 = 3 >= 2`, to `ans = 1, hi = 0`. `mid = 0`: `3 - 0 - 1 = 2 >= 2`, to `ans = 0, hi = -1`. `2 + 0 = 2` print karo.
- `k = 3`: `mid = 1`: `3 >= 3`, to `ans = 1, hi = 0`. `mid = 0`: `2 >= 3`? Nahi, `lo = 1`. `3 + 1 = 4` print karo.
- `k = 5`: `mid = 1`: `3 >= 5`? Nahi, `lo = 2`. `mid = 2`: `9 - 2 - 1 = 6 >= 5`, to `ans = 2, hi = 1`. `5 + 2 = 7` print karo.

Number line se check karo: khaali numbers 1, 2, 4, 6, 7, 8, 10, ... hain. 2nd 2 hai, 3rd 4 hai, 5th 7 hai. Saare 3 milte hain.

Aur Example 2, `a = 1 2 3 4 5`: har `miss(i)` 0 hai, to kisi bhi `k >= 1` ke liye test kabhi true nahi, `ans` 5 rehta hai, aur jawab `1 + 5 = 6` aur `4 + 5 = 9` hain.

Example 3 bade numbers ke saath wahi steps dikhata hai. `a = 999999999999 1000000000000`, to `miss(0) = 999999999999 - 0 - 1 = 999999999998` aur `miss(1) = 1000000000000 - 1 - 1 = 999999999998`: use wale 2 numbers bilkul paas paas hain, to unke beech koi khaali number nahi. `k = 999999999998` ke liye: `mid = 0`, `miss(0) >= k`, to `ans = 0`, aur jawab `999999999998 + 0 = 999999999998` hai, `a[0]` ke theek neeche wala number. `k = 999999999999` ke liye: `mid = 0` fail, `lo = 1`; `mid = 1` bhi fail, `lo = 2`; loop `ans = 2` par khatam, aur jawab `999999999999 + 2 = 1000000000001` hai, list ke baad pehla number. Search me kuch bhi numbers ke size par nirbhar nahi; sirf types par.

**Ek picture jo madad karti hai.** Use wale numbers ko number line par baadh ke khambhe socho aur khaali numbers ko unke beech ke gaps. `a[0]` se pehle ka gap `a[0] - 1` khaali numbers rakhta hai. `a[i - 1]` aur `a[i]` ke beech ka gap `a[i] - a[i - 1] - 1` khaali numbers rakhta hai. Tab `miss(i)` bas khambha `a[i]` tak saare gaps ka kul size hai: **gap sizes ka prefix sum**, isiliye wo kabhi kam nahi hota. Sawaal "`k`-th khaali number kahan hai?" ban jaata hai "kis gap me gap sizes ka running total pehli baar `k` tak pahunchta hai?", aur first-true search iska jawab gaps ko ek ek jode bina deti hai, kyunki `a[i] - i - 1` har running total seedha deta hai. Aakhri khambhe ke baad gap kabhi khatam nahi hota, aur wahi default `n` hai.

> **Note:** Test `>=` use karta hai, `>` nahi. `>` ke saath Example 4 me `k = 2` index 0 ko chhod deta (uska `miss` theek 2 hai) aur `2 + 1 = 3` print karta, ek use wala number. "`k`-th khaali number `a[i]` se neeche hai" ka matlab hai "`a[i]` se neeche kam se kam `k` khaali numbers hain".

**C++.**

```cpp
// a is vector<long long>, k is long long
int lo = 0, hi = n - 1, ans = n;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] - mid - 1 >= k) {
        ans = mid;
        hi = mid - 1;
    } else {
        lo = mid + 1;
    }
}
long long result = k + ans;
```

`a[mid] - mid - 1` ek `long long` aur ek `int` milata hai; C++ pehle `mid` ko `long long` banata hai, to subtraction 64 bits me hota hai. `k + ans` bhi 64-bit hai, kyunki `k` hai.

**Java.**

```java
// a is long[], k is long
int lo = 0, hi = n - 1, ans = n;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] - mid - 1 >= k) {
        ans = mid;
        hi = mid - 1;
    } else {
        lo = mid + 1;
    }
}
long result = k + ans;
```

Wahi program. Indexes `int` rehte hain, kyunki wo zyada se zyada 10^5 hain; sirf values `long` hain. Java in expressions me `mid` aur `ans` ko `long` tak badhata hai, to kuch wrap nahi hota.

**Ek aur tareeka jo bhi pass hota hai.** Index ki jagah jawab ki value `v` par binary search: `v` tak khaali numbers ki ginti `v` minus `a[i] <= v` walon ki ginti hai, jo `v` badhne par kabhi kam nahi hoti, to jawab pehla `v` hai jiski wo ginti `>= k` ho. Us search ke har step ko list par ek andar ki binary search (upper bound) chahiye, to ye har sawaal par O(log(10^12) · log n) leta hai, lagbhag 40 · 17 baar dekhna. Ye chalta hai, par dheema hai aur isme sahi karne ke liye 2 searches hain. `miss(i)` ke saath index par search saaf idea hai, kyunki list me jaankari pehle se hai.

> **Note:** Tumne binary search `while (lo < hi)` ke saath `hi = mid` likhi dekhi hogi. Wo half-open roop wahi first true dhoondh sakta hai, par is chapter me hum 1 closed template rakhte hain, `while (lo <= hi)` ke saath `ans = mid; hi = mid - 1` aur `lo = mid + 1`, taaki default `ans = n` code me dikhta rahe.

**Complexity ke dabbe.** Upar ginna har sawaal par O(k + n) hai. List par chalna har sawaal par O(n) hai. First-true search har sawaal par O(log n) hai. Input padhna O(n + q) hai. To kul O(n + q log n). Di gayi list ke saath isse kaafi behtar nahi kar sakte, kyunki har sawaal ka apna `k` hai.

## Code likho

Agar `miss(i) = a[i] - i - 1` aur default `n` saaf hain, to code kuch lines ka hai. Pehle sanity checks:

- Kya numbers, `k` aur jawab sab 64-bit hain?
- Kya khaali ginti `a[mid] - mid - 1` hai, `- 1` ke saath?
- Kya test `>= k` hai, `> k` nahi?
- Kya `ans` `n` se shuru hota hai, `n - 1` ya `-1` se nahi?
- Kya print hone wali value `k + ans` hai, `a[ans]` ya `k + ans + 1` nahi?
- Kya input tez padha jaata hai, aur kya saare `q` jawab 1 output string me jama hote hain?

**Input size ke baare me.** Sabse bade tests me 10^5 tak use wale numbers aur 13-digit values wale das hazaaron sawaal hain, 900 KB input ke kareeb. To C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, Java chhoti `In` class (`StringTokenizer` ke saath ek `BufferedReader`, values ke liye `nextLong`), aur dono poora output print se pehle 1 string me banate hain.

**Ise brute force ke saath test karo.** 30 tak ke numbers, 30 tak ke `k`, aur upar ginne wale brute force ke saath ek chhota script is section ka har bug pakad leta hai, kyunki chhote numbers par upar ginna turant hai. 2^31 se upar ki values wala 1 haath se bana test jodo; chhote random tests wahan kabhi nahi pahunchte, aur type ki galtiyan wahin rehti hain.

[[code-tabs]]

C++ aur Java code step dar step milte hain: input padho, aur har `k` ke liye `a[mid] - mid - 1 >= k` par default `n` ke saath first-true search chalao, phir `k + ans` print karo. C version wahi program hai `scanf` aur `%lld` ke saath. JavaScript me yahan ka har number `2^53` se neeche hai, to seedhe numbers saari values aur jawab exact rakhte hain.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Hum dekhte hain ki first-true search har baar left jaati hai jab use kaafi khaali numbers milte hain, aur phir jawab `k + ans`.

[[visual:free-number-dry-run]]

`k = 1` ke liye search index 0 par khatam hoti hai, to jawab `1 + 0 = 1` hai. `k = 3` ke liye wo index 2 par khatam hoti hai, to jawab `3 + 2 = 5` hai. `k = 7` ke liye kisi index ke neeche kaafi khaali numbers nahi, `ans` `n = 4` par rehta hai, aur jawab `7 + 4 = 11` hai.

**Time complexity:** search ke liye har sawaal par O(log n), to input gin kar kul O(n + q log n). `n = q = 10^5` ke liye ye lagbhag `10^5 · 17` hai, `2 · 10^6` steps se kam, list walk ke `10^10` tak aur upar ginne ke `10^17` tak ke saamne.

**Space complexity:** list ke liye O(n). `miss` kabhi store nahi hota.

Dilchasp observations:

- **Jo gayab hai use jo maujood hai usse gina ja sakta hai.** `a[i] - i - 1` anant number line ko `n` gintiyon ke array me badal deta hai.
- **Strictly badhta input kabhi na ghatne wali ginti deta hai.** Har gap apna size `miss` me jodta hai, aur gap kabhi negative nahi.
- **First-true index ka matlab hai, sirf position nahi.** Wo jawab se neeche use wale numbers ki ginti hai, isiliye jawab `k + i` hai.
- **Default utna hi maayne rakhta hai jitna loop.** "Ant ke paar" yahan asli jawab hai, aur `n` uska index hai.
- **Jawab kabhi list me nahi hota.** Ye seedhi baat ek saath 2 galat raaste pakadti hai.
- **Derived array ko store karna zaroori nahi.** Search har sawaal par sirf lagbhag 17 jagah `miss(mid)` padhti hai, to use wahin nikaalna banaane se sasta hai.

Humne ise kaise test kiya:

- Brute force (list walk) ne har chhota test check kiya.
- Kai `i` ke liye `miss(i)` ke barabar `k`, aur 1 zyada ya kam, `a[i] - i` aur `>=` ki jagah `>` pakadta hai.
- Jin lists ke andar kuch khaali nahi (1 se `n`), aur jin sawaalon ka jawab ant ke paar hai, default `n - 1` pakadte hain.
- 10^12 ke paas shuru hone wali lists, 10^12 tak ke `k`, aur kuch use wale numbers ke saath `k = 2147483647` 32-bit types pakadte hain.
- Lagaatar numbers ke runs se bani lists, jinke beech bahut bade jump hain, har size ke gaps check karti hain.
- Kai tests me bade `k` 1, 2, 3, ... upar ginna pakadte hain.

**Overflow kaisa dikhta hai.** Edge test `a = 1 2 3 4 5` ko `k = 2147483647` ke saath lo. Sahi jawab `2147483647 + 5 = 2147483652` hai. Jo Java program `nextInt` se padhta hai wo padhna jhel jaata hai, kyunki `2147483647` theek sabse bada `int` hai, par `int` me `k + ans` ghoom kar `-2147483644` ban jaata hai, ek negative account number. Sample 3 par wahi program itna bhi nahi pahunchta: `Integer.parseInt` `999999999999` par throw karta hai aur program error ke saath ruk jaata hai. Dono cases me search me kuch galat nahi; sirf types galat hain.

Aam galtiyan:

- `a[i] - i - 1` ki jagah `a[i] - i`.
- `ans` ko `n - 1` ya `-1` se shuru karna.
- Test me `>=` ki jagah `>`.
- Numbers, `k`, ya `k + i` ke liye `int`.
- `k + ans` ki jagah `a[ans] - 1` ya list ki koi aur value print karna.
- Number line par upar ginna, jo list me nahi, jawab me linear hai.

Is chapter ke related problems: `first-and-last-roll-call` (sorted list par first true aur last true), `last-affordable-day` (daamon ki sorted list par last true) aur `first-tall-enough-pole` (derived array par first true, oonchaiyon ka running maximum).

Interview follow-ups:

- **Agar khaali numbers 1 ki jagah 0 se shuru hon?** Tab `miss(i) = a[i] - i`, aur jawab `k - 1 + i` hai. Ise dekhne ke liye sabse chhota case phir se haath se karo.
- **Agar sawaal ho "`L` se upar `k`-th khaali number"?** Usi idea se `L - 1` tak ke khaali numbers gino (`L - 1` par upper bound use wali ginti deta hai), use `k` me jodo, aur aam sawaal poochho.
- **Agar list sorted na ho?** Use ek baar O(n log n) me sort karo; agar usme repeats ho sakte hain, pehle unhe hatao, warna `miss` galat hoga.
- **Agar sawaalon ke beech list me numbers jude?** Tab `a` badalta hai aur indexes khisakte hain. Compressed values par ek balanced tree ya Fenwick tree "`v` tak use wale numbers" gin sakta hai, aur phir `v` par binary search har sawaal ka jawab O(log^2) me deti hai.
- **Agar saare sawaal pehle se pata hon?** Unhe `k` se sort karo aur `k` badhne ke saath list par 1 pointer chalao: bina kisi binary search ke O(n + q log q), usi idea ka 2-pointer version.

**Revision card:** `a[i]` se neeche `miss(i) = a[i] - i - 1` khaali numbers, kabhi kam nahi; default `n` ke saath `miss(i) >= k` ka first true; jawab `k + i`; O(n + q log n); har jagah 64-bit; jaal: `a[i] - i`, default `n - 1`, `int`, upar ginna.

**Jab tum kuch aisa dhoondho jo maujood nahi, use maujood cheezon ke zariye gino, aur jo index milta hai use batane do ki kitna khisakna hai.**
