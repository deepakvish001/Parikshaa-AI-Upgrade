## Samasya

**Stall positions `a[1] < a[2] < ... < a[n]` diye hain. `x` par khade har visitor ke liye jo `k` stalls chahta hai, `x` ke sabse paas ke `k` stalls print karo (doori `|p - x|`, tie chhoti position ko jaata hai), position ke badhte order me.**

```
Input:
8 3
4 9 15 22 30 41 47 60
20 3
45 2
12 1

Output:
15 22 30
41 47
9
```

20 se sabse paas ke stalls 22 (2 door), 15 (5 door) aur 30 (10 door) hain; 9 11 door hai aur bas chhoot jaata hai. 45 se sabse paas ke 2 47 aur 41 hain. 12 se stalls 9 aur 15 dono 3 door hain, aur tie chhoti position, 9, ko jaata hai.

## Samasya samjho

Turant code par mat koodo. Statement me 3 niyam hain, aur har ek wo jagah hai jahan hal galat ho sakta hai.

- **Paas hona doori `|p - x|` hai.** Theek `x` par khade stall ki doori 0 hai. `x` kahin bhi ho sakta hai: stall par, stalls ke beech, pehle stall se pehle ya aakhri ke baad.
- **Tie chhoti position ko jaata hai.** 2 stalls barabar door tabhi ho sakte hain jab wo `x` ki ulti taraf hon (positions alag hain). Tab left wala, chhoti position, paas gina jaata hai. Isse jawab unique banta hai.
- **Output position ke badhte order me hai,** paas hone ke order me nahi. `x = 20` ke liye hum `15 22 30` print karte hain, jabki 22 sabse paas hai.

Ye raha Sample 1, `x = 20` se dooriyon ke saath:

| stall | 4 | 9 | 15 | 22 | 30 | 41 | 47 | 60 |
|---|---|---|---|---|---|---|---|---|
| distance from 20 | 16 | 11 | 5 | 2 | 10 | 21 | 27 | 40 |

3 sabse chhoti dooriyan 2, 5 aur 10 hain: stalls 22, 15 aur 30. Dekho list me wo kahan baithe hain: positions 3, 4 aur 5 (1-based), **ek ke bagal me ek**. Ye kismat nahi hai, aur yahi poori problem ki chaabi hai.

> **Note:** Interview me kuch bhi likhne se pehle poochho "jawab kis order me hona chahiye?" aur "ties kaise tootenge?". "k sabse paas" poora lagta hai, par un 2 jawabon ke bina bahut se sahi dikhne wale outputs hain, aur judge sirf 1 maanta hai.

Hal ka dhaancha, hal jaane se pehle:

```
read n, q, the stalls -> for each (x, k): find which k stalls, fast -> print them in increasing order
```

### Input ke sawaal

- Kitne stalls? **1 se 10^5 tak.** Positions alag aur sorted hain.
- Kitne visitors? **1 se 10^5 tak.**
- `k` kitna bada ho sakta hai? **1 se `n` tak,** aur saare `k` ka total zyada se zyada 10^5 hai. To akela printing zyada se zyada 10^5 numbers hai.
- Position kitni badi? **1 se 10^9 tak,** aur `x` bhi. `x - a[i]` jaise farak size me 10^9 se neeche hain aur `int` me aate hain, par hum phir bhi 64-bit use karte hain.
- Kya `x` saare stalls ke bahar ho sakta hai? **Haan,** pehle stall se pehle ya aakhri ke baad.
- Kya `x` theek kisi stall par ho sakta hai? **Haan;** us stall ki doori 0 hai aur wo hamesha chuna jaata hai.

### Output ke sawaal

- Kitni lines? **Har visitor ki 1.**
- Line par kya hai? **Theek `k` positions, badhti hui, spaces se alag.**
- Kya jawab unique hai? **Haan,** tie ke niyam aur tay order ki wajah se.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch visitors ke jawab haath se nikaalte hain.

**Example 1:** Sample 1: `(20, 3)` → `15 22 30`, `(45, 2)` → `41 47`, `(12, 1)` → `9`.

**Kyun ye example?** Pehle visitor ko `x` ki dono taraf stalls milte hain: left me 15, right me 22 aur 30, to window right ki taraf jhukti hai. Doosre ko har taraf 1 milta hai. Teesre me tie hai, aur tie ka niyam jawab tay karta hai.

**Example 2:** `10 20 30 40 50` ke saath `(5, 2)` → `10 20`, `(100, 3)` → `30 40 50`, `(30, 5)` → saare 5.

**Kyun ye example?** Gali ke bahar ke visitors: pehle stall se pehle sabse paas ke stalls bas pehle `k` hain; aakhri stall ke baad, aakhri `k`. Aur `k = n` sab le leta hai.

**Example 3:** `1 3 5 7` ke saath `(4, 2)` → `3 5`, `(4, 3)` → `1 3 5`, `(6, 1)` → `5`.

**Kyun ye example?** Har jagah ties. 4 se stalls 3 aur 5 dono 1 door hain, aur stalls 1 aur 7 dono 3 door; `k = 3` ke liye 1 aur 7 ka tie teesra stall tay karta hai.

Chalo Example 1 ke pehle visitor se shuru karte hain aur haath se stalls chunte hain, jaise desk par ek helper karega: 20 ke left aur right dekho aur paas wala stall lete raho.

- 20 ke left me sabse paas 15 hai (5 door), right me sabse paas 22 (2 door). 22 lo.
- Left 15 (5) ke saamne right 30 (10). 15 lo.
- Left 9 (11) ke saamne right 30 (10). 30 lo. Hamare paas 3 stalls hain: 22, 15, 30.
- Unhe order me print karo: `15 22 30`.

Ye "bahar ki taraf badho" wala idea pehle se achha hai, par pehle sabse seedha sahi tareeka likhte hain, aur phir banawat dhoondhte hain.

Observations:

- **Chune gaye stalls hamesha list me padosi hain.** Maan lo stall `p` chuna gaya aur stall `s` `p` aur `x` ke beech hai. Tab `s` `x` ke `p` se strictly paas hai (positions alag hain), to `s` bhi chuna jaana chahiye. To chune gaye stalls `x` ke aas-paas ek bina gap ka hissa bharte hain: kisi shuruaat `L` ke liye ek **window** `a[L..L + k - 1]`.
- **To jawab 1 number hai, `L`.** Aur `L` 0 aur `n - k` (0-based) ke beech hai, taaki window fit ho.
- **2 padosi windows 1 swap me alag hain.** `L` wali window me `a[L]` hai aur `L + 1` wali me uski jagah `a[L + k]`; baaki `k - 1` stalls same hain. To "kaunsi window behtar?" ka matlab hai "kaun paas hai, `a[L]` ya `a[L + k]`?".
- **Window pehle se sorted nikalti hai.** `a[L], a[L + 1], ..., a[L + k - 1]` print karna muft me badhta order hai.

**Pehle ek galat raasta.** Window ka idea ek shortcut sujhata hai: dhoondho ki list me `x` kahan jaata (`x` par ya uske baad ka pehla stall) aur uske har taraf `k / 2` stalls lo. Ise `1 2 3 100 200 300` par `x = 50` aur `k = 3` ke saath try karo. 50 par ya uske baad ka pehla stall 100 hai, index 3 par, to shortcut index `3 - 1 = 2` se shuru hota hai: wo `3 100 200` print karta hai. **Lekin ye galat jawab hai!** Stalls 3, 2 aur 1 ki dooriyan 47, 48 aur 49 hain, aur stall 100 ki 50. Sahi jawab `1 2 3` hai, poora left me. **Seekh: window `x` ke aas-paas hai, par us par centred nahi. Wo left ya right kitna jhukti hai ye gaps par tika hai, to shuruaat dhoondhni padti hai, andaaza nahi lagaana.**

**Doosra galat raasta.** Ab 2 padosi windows ko "`a[L]` tabhi rakho jab wo `a[L + k]` se strictly paas ho" se compare karo. Example 1 ke visitor `(12, 1)` par: 1 wali window `9` hai aur 2 wali `15`, dono 3 door. Strict test kehta hai "9 strictly paas nahi, right jao", aur jawab 15 ban jaata hai. **Lekin ye galat jawab hai!** Statement kehta hai tie chhoti position, 9, ko jaata hai. **Seekh: statement ka tie niyam code me theek 1 character ban jaata hai. "Chhoti position jeet-ti hai" ka matlab hai left stall tie jeet-ta hai, to left window rakhne wala test `<=` use kare.**

### Brute force

Sabse seedha sahi tareeka har visitor ke liye saare stalls ko paas hone se sort karta hai.

```
for each visitor (x, k):
    sort all stalls by (|p - x|, p)       # distance first, then the smaller position
    take the first k
    sort those k by position and print them
```

Ye saaf sahi hai: sort order theek statement ka "paas" ka idea hai, ties samet, to pehle `k` hi `k` sabse paas hain, aur doosra sort zaroori output order deta hai.

Ye kitna slow hai? Har visitor `n` stalls sort karta hai, O(n log n). `n = 5 · 10^4` aur `5 · 10^4` visitors ke saath ye lagbhag `5 · 10^4 · 5 · 10^4 · 16 ≈ 4 · 10^10` comparisons hai. C++ version hamare sabse bade tests par 1 second ki limit ke saamne 20 seconds se kaafi aage chalta hai. Chhote tests ke liye ye achha checker hai.

Barbaadi kahan hai? Stalls pehle se position se sorted hain, aur jawab ek window hai. Doori se sort karna wo order phenk deta hai aur har visitor ke liye shuru se ek alag order banata hai, bas unme se `k` padhne ke liye.

### Optimal

Hum window ki shuruaat `L` ko course ke template se, uske "pehla true" roop me, binary search karte hain.

`[0, n - k]` me ek shuruaat `L` ke liye test define karo

```
ok(L) = (L == n - k) or (x - a[L] <= a[L + k] - x)
```

Ye poochhta hai: "kya `L` wali window `L + 1` wali window se kam se kam utni achhi hai?" 2 windows sirf `a[L]` aur `a[L + k]` me alag hain, aur `a[L] < a[L + k]`.

- Agar `a[L] ≤ x ≤ a[L + k]`, to 2 taraf seedhi dooriyan hain: `x - a[L]` left stall kitna door hai, `a[L + k] - x` right stall kitna door. `<=` ka matlab hai "left stall paas hai, ya tie", aur tie left (chhote) stall ko jaata hai. To `ok(L)` theek "`a[L]` rakho" hai.
- Agar dono `x` ke right me hain (`x < a[L]`), to `x - a[L]` negative hai aur `a[L + k] - x` positive, to `ok(L)` true hai. Sahi: 2 me se `a[L]` paas hai.
- Agar dono `x` ke left me hain (`a[L + k] < x`), to `x - a[L]` `x - a[L + k]` se bada hai, jo positive hai, jabki `a[L + k] - x` negative hai, to `ok(L)` false hai. Sahi: `a[L + k]` paas hai.

Ab mukhya baat. Likho `f(L) = (x - a[L]) - (a[L + k] - x) = 2x - a[L] - a[L + k]`. Jaise `L` badhta hai, `a[L]` aur `a[L + k]` dono badhte hain, to **`f(L)` strictly ghatta hai**. `ok(L)` hai `f(L) <= 0`, to ye false, false, ..., false, true, true, ..., true hai. Ye monotone hai, aur binary search pehla true `L` dhoondh leta hai.

Wahi pehla true `L` jawab hai. Har `L' < L` ke liye `ok(L')` false hai: `L' + 1` wali window `L'` wali se strictly behtar hai, to right jaana `L` tak cheezein sudhaarta hai. Har `L' ≥ L` ke liye `ok(L')` true hai: `L'` wali window `L' + 1` wali se kam se kam utni achhi hai, to `L` ke baad right jaana kabhi madad nahi karta. Sabse achhi window `L` par hai.

**Pattern ek baar dekho.** Example 1 ke pehle visitor (`x = 20`, `k = 3`) ke liye, har us shuruaat ke liye jiske right me window hai, ye raha `f(L) = 2x - a[L] - a[L + 3]`:

| L | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| a[L] | 4 | 9 | 15 | 22 | 30 |
| a[L + 3] | 22 | 30 | 41 | 47 | 60 |
| f(L) | 14 | 1 | -16 | -29 | -50 |

Values sirf neeche jaati hain. `f(0) = 14 > 0` kehta hai "stall 22 stall 4 se 14 metre paas hai (signed matlab me), to right jao"; `f(1) = 1 > 0` 9 ke saamne 30 ke baare me wahi kehta hai, 1 metre se; `f(2) = -16 ≤ 0` kehta hai "15 41 ko harata hai, ruko". Pehla `L` jahan `f(L) ≤ 0` 2 hai, aur binary search in 5 me se sirf 3 values dekh kar use dhoondh leta hai. Tie is row me 0 hota, aur `≤ 0` use "ruko" ginta hai, jo chhoti position wala niyam hai.

```
lo = 0, hi = n - k - 1, ans = n - k
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if x - a[mid] <= a[mid + k] - x: ans = mid, hi = mid - 1
    else: lo = mid + 1
print a[ans], a[ans + 1], ..., a[ans + k - 1]
```

Ye course ka template "pehla true" roop me hai. `L = n - k` ke right me koi window nahi, to wo hamesha allowed hai: wo default `ans` hai, aur search sirf shuruaat `0..n - k - 1` test karta hai. Wahan `mid + k ≤ n - 1`, to `a[mid + k]` hamesha exist karta hai. True par hum `ans = mid` yaad rakhte hain aur `hi = mid - 1` se left dekhte rehte hain; false par `lo = mid + 1`. Jab range khaali ho jaati hai, `ans` pehli true shuruaat hai.

Chalo Example 1 chalaate hain. Indexes 0-based hain: `a = 4 9 15 22 30 41 47 60`.

**Visitor `(20, 3)`:** `lo = 0`, `hi = 8 - 3 - 1 = 4`, `ans = 5`.

| lo | hi | ans | mid | a[mid] | a[mid + 3] | x - a[mid] | a[mid + 3] - x | ok? |
|---|---|---|---|---|---|---|---|---|
| 0 | 4 | 5 | 2 | 15 | 41 | 5 | 21 | haan, ans = 2, hi = 1 |
| 0 | 1 | 2 | 0 | 4 | 22 | 16 | 2 | nahi, lo = 1 |
| 1 | 1 | 2 | 1 | 9 | 30 | 11 | 10 | nahi, lo = 2 |

`L = ans = 2`, window `a[2..4] = 15 22 30`. Ye haath wale run se milta hai.

**Visitor `(45, 2)`:** `lo = 0`, `hi = 5`, `ans = 6`.

| lo | hi | ans | mid | a[mid] | a[mid + 2] | x - a[mid] | a[mid + 2] - x | ok? |
|---|---|---|---|---|---|---|---|---|
| 0 | 5 | 6 | 2 | 15 | 30 | 30 | -15 | nahi, lo = 3 |
| 3 | 5 | 6 | 4 | 30 | 47 | 15 | 2 | nahi, lo = 5 |
| 5 | 5 | 6 | 5 | 41 | 60 | 4 | 15 | haan, ans = 5, hi = 4 |

`L = 5`, window `41 47`. Pehli row me ek negative value hai: 15 aur 30 dono 45 ke left me hain, aur test sahi kehta hai "right jao".

**Visitor `(12, 1)`:** `lo = 0`, `hi = 6`, `ans = 7`. `mid = 3`: `12 - 22 = -10 <= 30 - 12 = 18`, haan, `ans = 3`, `hi = 2`. `mid = 1`: `12 - 9 = 3 <= 15 - 12 = 3`, haan (tie), `ans = 1`, `hi = 0`. `mid = 0`: `12 - 4 = 8 <= 9 - 12 = -3`, nahi, `lo = 1`. `L = 1`, window `9`. `<=` ne tie par left stall rakha, jaisa statement maangta hai.

Aur Example 2, `10 20 30 40 50` par `(100, 3)`: `hi = 1`, `ans = 2`. `mid = 0`: `100 - 10 = 90 <= 40 - 100 = -60`, nahi, `lo = 1`. `mid = 1`: `100 - 20 = 80 <= 50 - 100 = -50`, nahi, `lo = 2`. `L = ans = 2`, window `30 40 50`, aakhri 3 stalls. `(30, 5)` ke saath `hi = 5 - 5 - 1 = -1`, loop nahi chalta, aur `ans = 0` saare 5 stalls deta hai.

Tumhe ye search half-open roop me bhi mil sakta hai, `hi = n - k` `while (lo < hi)` aur true par `hi = mid` ke saath; wo wahi `L` deta hai, par ye course har jagah band template rakhta hai.

> **Note:** Test me absolute values mat lo. `x - a[mid]` aur `a[mid + k] - x` jaan-boojh kar signed hain: jab dono stalls `x` ki ek hi taraf hon, to signs hi test ko sahi taraf le jaate hain. Yahan, alag positions ke saath, `|x - a[mid]| <= |a[mid + k] - x|` sanyog se wahi jawab deta hai, par dohraayi positions ke saath ye monotone pattern tod deta hai, aur signed roop hi wo hai jise prove karna aasan hai.

**C++.**

```cpp
// for each visitor (x, k):
int lo = 0, hi = n - k - 1, ans = n - k;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (x - a[mid] <= a[mid + k] - x) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
int L = ans;
for (int i = L; i < L + k; i++) {
    if (i > L) out += ' ';
    out += to_string(a[i]);
}
out += '\n';
```

`a` `vector<long long>` hai aur `x` `long long`, to subtractions 64-bit hain. In limits par wo `int` me aa jaate, par `2x - a[L] - a[L + k]` jaisa hisaab theek wahi jagah hai jahan badi limit overflow karti, to 64-bit safe aadat hai.

**Java.**

```java
// for each visitor (x, k):
int lo = 0, hi = n - k - 1, ans = n - k;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (x - a[mid] <= a[mid + k] - x) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
int L = ans;
for (int i = L; i < L + k; i++) {
    if (i > L) out.append(' ');
    out.append(a[i]);
}
out.append('\n');
```

Wahi program; `a` `long[]` hai aur `x` `long`. Window seedha array se print hoti hai.

**Ek aur O(log n + k) tareeka: bahar ki taraf badho.** Lower bound se `r` dhoondho, `x` par ya uske baad ka pehla stall, aur `l = r - 1` set karo. Phir `k` baar dohraao: `a[l]` lo agar wo exist kare aur `x - a[l] <= a[r] - x` (ya agar `r` ant ke bahar chala gaya), warna `a[r]` lo, aur us pointer ko bahar ki taraf khiskao. Ant me chune gaye stalls theek `a[l + 1..r - 1]` hain, to wo range print karo. Ye upar wala haath ka run hai, utna hi tez hai, aur iska tie niyam wahi `<=` hai. Iska jaal output order hai: agar tum har stall lete hi print karo, to line sabse paas pehle (`22 15 30`) nikalti hai, badhti position me nahi. Uski jagah ant me range print karo.

**Complexity ke dabbe.** Brute force har visitor O(n log n) hai. Sorting O(n log n) ka dabba hai, aur theek wahi hai jise hum dohraana nahi chahte. Har visitor O(n) ka scan (jaise `k` sabse paas ka selection) bhi hamari limits par `10^10` steps tak hai. Har visitor O(log n) binary search hai, aur yahan wo window ki shuruaat dhoondhta hai; printing O(k) jodti hai, aur `k` ka total zyada se zyada 10^5 hai. Hum har visitor O(k) se behtar nahi kar sakte, kyunki hame `k` numbers print karne hain.

## Code likho

Agar window ki tasveer aur monotone test saaf hain, to code chhota hai. Pehle sanity checks:

- Kya search `lo = 0`, `hi = n - k - 1` aur `ans = n - k` se shuru hota hai?
- Kya test `x - a[mid] <= a[mid + k] - x` hai, signed, tie niyam ke liye `<=` ke saath?
- Kya true par `ans = mid; hi = mid - 1` aur false par `lo = mid + 1` hai, `while (lo <= hi)` ke saath?
- Kya print hui range `a[L..L + k - 1]` hai, usi order me, single spaces ke saath?
- Kya `k = n` kaam karta hai? Tab `hi = -1`, loop nahi chalta, `ans = 0`, aur sab print hota hai.
- Kya input tez padha jaata hai, aur kya saara output 1 string me banta hai?

**Input aur output size ke baare me.** Sabse bade tests me 5 · 10^4 stalls aur 5 · 10^4 visitors hain, aur ek test 10^5 positions ki ek akeli line print karta hai. To C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, Java chhoti `In` class, aur dono output 1 string me jama karte hain. Bahut se chhote appends se line banana theek hai; number dar number `System.out.print` se print karna nahi.

**Brute force ke saath test karo.** 1 se 10 lambai ki random stall lists, 1 se 20 tak positions (taaki ties aam hon), 0 se 21 tak random `x` aur 1 se `n` tak har `k` ke saath ek stress loop binary search ko "(doori, position) se sort" se compare karta hai. Ties hi test karne ki cheez hain: 10^9 par phaili positions ke saath `<=` ki jagah likha `<` hazaaron random tests jhel jaata. Barabar spacing (2, 4, 6, ...) aur beech ke odd numbers par `x` use karo, jahan har `x` ek tie hai.

**Har visitor kitne tests?** Search `n - k + 1` mumkin shuruaaton par chalta hai, to use zyada se zyada lagbhag `log2(n - k + 1)` tests chahiye: `n = 10^5` aur `k = 1` ke liye 17, aur `k = n` ke liye ek bhi nahi. To bada `k` search ko sasta banata hai jabki printing lambi hoti hai, aur chhota `k` ulta karta hai. Dono tarah har visitor ka kaam lagbhag `17 + k` steps hai, aur saare visitors par `k` wala hissa zyada se zyada 10^5 tak judta hai, utna hi jitna output hame waise bhi likhna hai.

[[code-tabs]]

C++ aur Java code step by step milte hain: stalls padho, phir har visitor ke liye `L` dhoondho aur window print karo. C version `scanf` aur 10^5 printed positions ke liye bane 1 output buffer ke saath wahi hai. JavaScript `a.slice(lo, lo + k).join(" ")` print karta hai, jo line 1 step me banata hai; plain numbers 10^9 tak positions exact rakhte hain.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Har visitor ke liye hum test ki gayi window shuruaat, wo jin 2 signed gaps ko compare karti hai, aur jis window par wo tikti hai, dekhte hain.

[[visual:haat-window-dry-run]]

Visitor 1 shuruaat 2, 0 aur 1 test karta hai aur `L = 2` par tikta hai: `15 22 30`. Visitor 2 2, 4 aur 5 test karta hai aur `L = 5` par tikta hai: `41 47`. Visitor 3 3, 1 aur 0 test karta hai, shuruaat 1 ke tie par left stall rakhta hai, aur `L = 1` par tikta hai: `9`.

**Time complexity:** stalls padhne me O(n), phir har visitor O(log n + k): kul O(n + q · log n + total k). Limits par ye lagbhag `10^5 + 10^5 · 17 + 10^5 ≈ 2 · 10^6` simple steps hai, har visitor par sort ke lagbhag `4 · 10^10` comparisons ke saamne.

**Space complexity:** stalls ke liye O(n), plus output.

Dilchasp observations:

- **Sorted list ke k sabse paas points ek window banate hain.** Chune gaye point aur `x` ke beech ka har point paas hai, to wo bhi chuna jaata hai.
- **Padosi windows 1 swap se alag hain.** Ye "`k` ke 2 sets compare karo" ko "2 numbers compare karo" me badal deta hai.
- **Test monotone hai kyunki `2x - a[L] - a[L + k]` ghatta hai.** Wahi 1 line poora saboot hai ki binary search allowed hai.
- **Tie niyam 1 character hai.** `<=` left (chhota) stall rakhta hai; `<` right wala rakhta.
- **Jawab muft me sorted nikalta hai,** kyunki window sorted list ka ek hissa hai.

Humne kaise test kiya:

- Brute force, (doori, position) se sort karke, har chhota test check karta tha.
- Barabar spacing wale stalls, `x` 2 stalls ke theek beech, lagbhag har visitor par ties banate hain aur `<` pakadte hain.
- `1 2 3 100 200 300` jaisi lists, aur door-door 2 kase hue jhund, `x` par centred window pakadte hain.
- `k ≥ 2` wala har visitor output order check karta hai, jo sabse paas pehle print karna pakadta hai.
- Pehle stall se pehle, aakhri ke baad, stall par khade visitors, aur `k = n` range ke ends check karte hain.
- 5 · 10^4 stalls aur 5 · 10^4 visitors har visitor par doori se sort pakadte hain.

Aam galtiyan:

- Test me `<=` ki jagah `<`, jo tie niyam tod deta hai.
- Stalls ko us order me print karna jisme wo mile, sabse paas pehle.
- Window ka andaaza `x` ke har taraf `k / 2` stalls lagaana.
- `L` ko `n - 1` tak dhoondhna, jo ant ke aage `a[L + k]` padhta hai.
- Absolute values use karna, jo chhupa deta hai ki test kyun kaam karta hai aur dohraayi positions par toot-ta hai.

Is chapter ke related problems: `nearest-bus-stop` (`k = 1` wala case, jahan lower bound aur 2 padosiyon ka 1 comparison kaafi hai), `kth-of-two-sorted-lists` (ek aur binary search jahan test ki gayi cheez split hai, value nahi) aur `best-bid-under-budget` (usi template ke saath floor search).

Interview follow-ups:

- **Agar positions dohra sakein to?** Window ka idea abhi bhi tikta hai, par tie niyam ko barabar positions ke liye matlab chahiye (jaise pehla index). Signed test `x - a[L] <= a[L + k] - x` tie left ko dene ke saath kaam karta rehta hai.
- **Agar stalls sorted na hon to?** Tab ek baar sort karo, O(n log n), aur har visitor ka jawab yahan ki tarah do. Ek akele visitor ke liye selection algorithm (doori par quickselect) average O(n) deta hai.
- **Agar points line par nahi, plane par hon to?** Window ka idea fail hota hai. Saare points par size `k` ka max-heap har query O(n log k) deta hai; bahut si queries ke liye k-d tree madad karta hai.
- **Agar visitors ke beech stalls khulein aur band hon to?** Balanced search tree (ya compressed positions par Fenwick tree), `x` ki position se "bahar ki taraf badho" walk ke saath, har visitor ka jawab O(k log n) me deta hai.
- **Agar visitor doori `d` ke andar ka har stall chahe to?** Wo 2 bounds hain: `x - d` par ya uske baad ka pehla stall aur `x + d` par ya usse pehle ka aakhri, O(log n) me, plus printing.

**Revision card:** jawab ek window `a[L..L + k - 1]` hai; `[0, n - k]` me pehla `L` jahan `x - a[L] <= a[L + k] - x`; `<=` tie niyam hai (chhoti position jeet-ti hai); window print karo, pehle se sorted; har visitor O(log n + k).

**Jab "k sabse paas" ka jawab sorted list ka ek hissa ho, to doori se sort mat karo: binary search karo ki hissa kahan shuru hota hai, sirf us stall ko jo hatoge us stall se compare karke jo jodoge.**
