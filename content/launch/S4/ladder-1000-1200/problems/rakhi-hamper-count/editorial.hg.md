## Samasya

**Har hamper ko `n` items me se har ek ke `a[i]` units chahiye. Godown me item `i` ke `b[i]` units hain, aur dukaan kul `k` extra units tak khareed sakti hai, items me kisi bhi tarah baantkar. Poore hampers ki sabse badi ginti print karo.**

```
Input:
3 60
3 5 2
40 22 9

Output:
13
```

13 hampers ko `3 · 13 = 39` rakhiyan, `5 · 13 = 65` mithai ke dabbe aur `2 · 13 = 26` diye chahiye. Godown me 40, 22 aur 9 hain, to dukaan ko `0 + 43 + 17 = 60` units khareedne honge, jo theek `k` hai. 14 hampers ko `42` rakhiyan chahiye, stock ke 40 se 2 zyada, saath me mithai ke 48 dabbe aur 19 diye: `2 + 48 + 19 = 69` units, 60 se zyada. To 13 jawab hai.

## Samasya samjho

Ye ladder ki problem hai, to statement ek kahaani sunata hai aur method hum par chhodta hai. Pehle niyamon ko pakka karte hain.

**Hamper** ek tay nuskha hai: item 1 ke `a[1]` units, item 2 ke `a[2]` units, aur aise hi. Har hamper wahi nuskha use karta hai. `x` hampers pack karne ke liye dukaan ko item `i` ke `a[i] · x` units chahiye. Uske paas `b[i]` hain. Agar `a[i] · x ≤ b[i]`, to item `i` theek hai. Agar nahi, to item `i` `a[i] · x - b[i]` units se **kam** hai, aur wo units khareedne padenge.

`k` extra units ek **saajha budget** hain. Dukaan unhe kisi bhi items par, kisi bhi bantwaare me laga sakti hai. Par 1 item ka unit doosre ki jagah nahi le sakta: faltu rakhiyan gayab mithai ka dabba nahi bharti. To `x` hampers tabhi possible hain jab

```
short(x) = sum over i of max(0, a[i] · x - b[i])  <=  k
```

Sawaal hai: **sabse bada `x` kya hai jiske liye `short(x) ≤ k`?**

Wo details jo output tay karti hain:

- **`k` 0 ho sakta hai.** Tab sirf godown ginta hai, aur jawab sabse chhota `b[i] / a[i]` (neeche round kiya) hai.
- **Godown khaali ho sakta hai.** Har `b[i] = 0` ke saath har hamper `a[1] + ... + a[n]` khareede units ka padta hai.
- **Jawab 0 ho sakta hai.** Agar 1 hamper bhi pahunch se bahar ho.
- **Jawab bada ho sakta hai.** `a[i] = 1`, `b[i] = 10^9` aur `k = 10^9` ke saath dukaan `2 · 10^9` hampers pack kar sakti hai. Ye `10^9` se zyada hai, jo seema log "kyunki har value zyada se zyada `10^9` hai" kehkar lagaana pasand karte hain.

Hal ka dhaancha, hal jaanne se pehle:

```
read n, k, a, b -> find the largest x with short(x) <= k -> print x
```

> **Note:** Jab kahaani kahe "tum kisi cheez ke `k` tak kahin bhi kharch kar sakte ho", to target `x` ka kul kharch ek jod ki tarah likho. Agar wo jod `x` badhne par sirf badhta hai, to budget ke andar sabse bada `x` banaane ki jagah search kiya ja sakta hai.

### Input ke baare me sawaal

- Kitne items? **1 se 10^5 tak.**
- Amounts kitne bade? **`a[i]` 1 se `10^9`, `b[i]` 0 se `10^9`, `k` 0 se `10^9` tak.**
- Kya `a[i]` 0 ho sakta hai? **Nahi.** Har hamper ko har item ka kam se kam 1 unit chahiye, to hum `a[i]` se surakshit bhaag de sakte hain.
- `a[i] · x` kitna bada ho sakta hai? **Ye is par nirbhar hai ki `x` kahan tak jaa sakta hai.** Agar hum sirf `x ≤ (b[i] + k) / a[i]` aazmaayein, to `a[i] · x ≤ b[i] + k ≤ 2 · 10^9`. Agar har item ke liye `x` ko `2 · 10^9` tak aazmaayein, to `a[i] · x` `2 · 10^18` tak pahunch sakta hai, lagbhag `9.2 · 10^18` ki 64-bit seema ke kareeb.

### Output ke baare me sawaal

- Kya print hota hai? **1 integer, poore hampers ki sabse badi ginti.**
- Kya ye 0 ho sakta hai? **Haan.**
- Kya `k` ke kai bantwaare same ginti de sakte hain? **Haan, par sirf ginti print hoti hai.**

## Hal tak pahuncho

Pehle kuch cases haath se karte hain.

**Example 1:** `a = 3 5 2`, `b = 40 22 9`, `k = 60` → `13`.

**Kyun ye example?** 3 items alag raftaar se khatam hote hain. Rakhiyan bahut hain, mithai aur diye kam hain, aur jawab budget theek poora use karta hai, jo `≤` ko `<` ke against test karta hai.

**Example 2:** `a = 4 7`, `b = 40 7`, `k = 0` → `1`.

**Kyun ye example?** Kuch khareeda nahi ja sakta. Akeli rakhiyan 10 hampers allow karti, mithai sirf 1. Sab units milaane wala shortcut, `(40 + 7) / (4 + 7) = 4`, yahan galat hai, kyunki faltu rakhiyan mithai nahi ban sakti.

**Example 3:** `a = 1 2`, `b = 0 0`, `k = 7` → `2`.

**Kyun ye example?** Godown khaali hai, to har unit khareeda jaata hai. Har hamper `1 + 2 = 3` units ka hai, aur 7 units 2 hampers (6 units) ke liye kaafi hain par 3 (9 units) ke liye nahi. Ye check karta hai ki jawab neeche round hota hai aur `lo` 0 se shuru ho sakta hai.

Example 1 par index 0 se shuru karke badhte `x` ke liye `short(x)` nikaalte hain:

- `x = 4`: chahiye `12, 20, 8`. Stock `40, 22, 9`. Kami: `0 + 0 + 0 = 0`.
- `x = 5`: chahiye `15, 25, 10`. Kami: `0 + 3 + 1 = 4`.
- `x = 10`: chahiye `30, 50, 20`. Kami: `0 + 28 + 11 = 39`.
- `x = 13`: chahiye `39, 65, 26`. Kami: `0 + 43 + 17 = 60`.
- `x = 14`: chahiye `42, 70, 28`. Kami: `2 + 48 + 19 = 69`.

Observations:

- **`x` badhne par `short(x)` kabhi nahi ghatta.** Har term `max(0, a[i] · x - b[i])` `x` badhne par badhta hai ya 0 rehta hai.
- **To possible `x` ek block `0, 1, ..., answer` banate hain.** Agar 13 hampers possible hain, to 12 bhi possible hain (unhe har cheez ke kam units chahiye). Agar 14 namumkin hain, to 15 bhi.
- **`x` ki 1 value check karna O(n) hai.** Bas `n` kamiyaan jodo.
- **Natural seemaayein hain.** Bina kuch khareede dukaan `min(b[i] / a[i])` hampers pack kar sakti hai, to utne hamesha possible hain. Aur agar saare `k` units item `i` par jaayein, tab bhi wo `(b[i] + k) / a[i]` se zyada hampers pack nahi kar sakti; ye har item ke liye sach hai, to jawab zyada se zyada `min((b[i] + k) / a[i])` hai.

Koi code likhne se pehle statement ko ek baar aur ladder problem ki tarah padhte hain aur poochhte hain ki kaun se shabd kis tool ki taraf ishaara karte hain:

- **"Poore hampers ki sabse badi ginti"** kisi cheez ki sabse badi value maangta hai. Akele ye ek formula, ek greedy niyam ya ek search kuch bhi ho sakta hai.
- **"Kul `k` units tak aur, kisi bhi tarah baantkar"** kehta hai ki tay target ke liye budget ka sabse accha istemaal saaf hai: har item ka theek utna khareedo jitna kam hai. To "kya ye target possible hai?" aasaan hai, jabki "sabse accha target kya hai?" saaf nahi.
- **"Ek item ka unit kabhi doosre item ki jagah use nahi ho sakta"** har us formula ko khaarij karta hai jo items ko jodta hai. Har item ko alag check karna hoga.
- **Limits, har jagah `10^9`,** targets ko 1-1 karke aazmaana khaarij karti hain.

"1 target check karna aasaan, sabse accha dhoondhna mushkil, aur checks monotone" answer par binary search ki pehchaan hai. Jab ye dikhe, chaalaak formula dhoondhna band karo aur check likho.

Example 1 par seemaayein `lo = min(40 / 3, 22 / 5, 9 / 2) = min(13, 4, 4) = 4` aur `hi = min(100 / 3, 82 / 5, 69 / 2) = min(33, 16, 34) = 16` hain. Jawab 13 andar hai.

### Brute force

Seedha tarika `x = 1, 2, 3, ...` aazmaata hai aur pehle na fit hone wale par rukta hai:

```
x = 0
while short(x + 1) <= k:
    x = x + 1
print x
```

Ye saaf taur par sahi hai, aur yahi hamara `brute.py` hai. Kitna dheema hai? Ye O(n) ke `answer + 1` checks karta hai. Jawab `2 · 10^9` tak ho sakta hai. Ek aam case bhi, 60000 items jinme `a[i]` 1 se 3 aur bhara godown, ka jawab lagbhag `1.7 · 10^8` hai, to brute force lagbhag `10^13` kadam karta hai. Hamara C++ version aise tests par 8 second se zyada chalta hai aur ab bhi khatam hone ke paas nahi. Ye sirf chhote jawab wale tests ka checker hai.

### Optimal

Observations theek wahi batate hain jo **answer par binary search** ke liye chahiye:

1. Ek haan/na sawaal: "kya `short(x) ≤ k`?"
2. Ye **monotone** hai: jawab tak har `x` ke liye haan, uske upar na.
3. Ise O(n) me check kar sakte hain.
4. Hume ek range `[lo, hi]` pata hai jisme jawab hai, aur `lo` pakka haan hai.

Answer variable ke saath closed template:

```
lo = min(b[i] / a[i]), hi = min((b[i] + k) / a[i]), ans = lo
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if short(mid) <= k: ans = mid, lo = mid + 1   // mid hampers fit; try more
    else: hi = mid - 1                            // too many; try fewer
print ans
```

Aur check, aise likha ki kabhi overflow na ho:

```
can_pack(x):
    need = 0
    for i = 1 to n:
        want = a[i] * x
        if want > b[i]:
            need = need + (want - b[i])
            if need > k: return false     // stop early
    return true
```

`lo = 4`, `hi = 16`, `ans = 4` ke saath Example 1 chalaate hain:

- `mid = 4 + 12 / 2 = 10`. `short(10) = 39 ≤ 60`. Haan: `ans = 10`, range `11..16`.
- `mid = 11 + 5 / 2 = 13`. `short(13) = 60 ≤ 60`. Haan: `ans = 13`, range `14..16`.
- `mid = 14 + 2 / 2 = 15`. Chahiye `45, 75, 30`: kami `5 + 53 + 21 = 79 > 60`. Nahi: range `14..14`.
- `mid = 14`. `short(14) = 69 > 60`. Nahi: range `14..13`, khaali.

Hum 4 checks ke baad 13 print karte hain. Sabse bade inputs par range zyada se zyada lagbhag `2 · 10^9` chaudi hai, to loop zyada se zyada lagbhag 31 baar chalta hai, har baar O(n).

Example 3 doosra sira dikhata hai. Godown khaali hai, `a = 1 2` aur `k = 7`. Seemaayein `lo = min(0 / 1, 0 / 2) = 0` aur `hi = min(7 / 1, 7 / 2) = min(7, 3) = 3` hain, aur `ans = 0`.

- `mid = 0 + 3 / 2 = 1`. 1 hamper ko 1 aur 2 units chahiye, sab khareede: `short(1) = 3 ≤ 7`. Haan: `ans = 1`, range `2..3`.
- `mid = 2 + 1 / 2 = 2`. `short(2) = 2 + 4 = 6 ≤ 7`. Haan: `ans = 2`, range `3..3`.
- `mid = 3`. `short(3) = 3 + 6 = 9 > 7`. Nahi: range `3..2`, khaali.

Hum 2 print karte hain. Dhyaan do ki `hi = 3` doosre item se aaya: saare 7 units us par lagaane par bhi us item ke sirf 3 hampers jitne (6 units) khareede ja sakte hain. Seema yahan pehle se tight hai; search ko sirf 0 aur 3 ke beech faisla karna tha.

Jaldi rukne ko kaam karte bhi dekhte hain. `x = 15` ke check me item 1 ke baad chalta total 5 hai, item 2 ke baad 58, aur item 3 ke baad 79. Usi pal wo 60 se aage jaata hai, aur hum aage ke kisi item ko dekhe bina "nahi" lautaate hain. 10^5 items aur bade andaaze ke saath ye aam taur par kuch hi items ke baad ruk jaata hai.

**Seemaayein sahi kyun hain?** `lo`: `x = min(b[i] / a[i])` ke saath har item me `a[i] · x ≤ b[i]`, to kuch kam nahi aur `short(x) = 0 ≤ k`. To `lo` asli haan hai, aur `ans = lo` se shuru karna surakshit hai. `hi`: agar `x` hampers possible hain, to akele item `i` ko `a[i] · x - b[i] ≤ short(x) ≤ k` khareede units chahiye, to `a[i] · x ≤ b[i] + k`, to har `i` ke liye `x ≤ (b[i] + k) / a[i]`. To jawab zyada se zyada `hi` hai.

**Kya sach me itni tight seemaaon ki zaroorat hai?** Sahi hone ke liye nahi: koi bhi `lo` jo pakka possible ho aur koi bhi `hi` jo pakka jawab se kam na ho, chalega. `lo = 0` aur `hi = 2 · 10^9` bhi chalte hain, kyunki har jawab us range me hai. Tight seemaayein 2 tarah madad karti hain. Wo search chhota karti hain: Example 1 par range `4..16` me 13 values hain aur 4 checks chahiye, jabki `0..2 · 10^9` ko lagbhag 31 chahiye. Aur wo har product `a[i] · x` ko zyada se zyada `b[i] + k ≤ 2 · 10^9` rakhti hain, to bina jaldi ruke wala check bhi overflow nahi kar sakta. Inhe nikaalne me items par 1 extra pass lagta hai, jo 31 checks ke saamne kuch nahi. Contest me, agar seema par shak ho, surakshit dheeli seema chuno aur check ko jaldi rukne se bachao; agar ek minute me tight seema nikaal sako, to wahi lo.

**Search sahi kyun hai?** Check theek `x ≤ answer` ke liye "haan" kehta hai, kyunki `short` monotone hai. Closed template `ans` ko ab tak ka sabse bada haan rakhta hai, haan ke baad daayein aur na ke baad baayein jaata hai, aur range khaali hone par rukta hai. Us pal har `x ≤ ans` possible saabit ho chuka hai (seedhe ya monotonicity se) aur har `x > ans` namumkin, to `ans` hi jawab hai.

Ab lalchaane wale galat raaste.

Pehla hai sab kuch milaa dena. "Godown me `40 + 22 + 9 = 71` units hain aur 60 aur khareedne hain, to 131 units; ek hamper `3 + 5 + 2 = 10` use karta hai; to 13 hampers." Example 1 par ye sanyog se 13 deta hai. **Par ye galat jawab deta hai!** Example 2 par ye `47 / 11 = 4` kehta hai, jabki mithai sirf 1 hamper allow karti hai. Milaane wala formula maanta hai ki 1 rakhi 1 mithai ke dabbe ki jagah le sakti hai. Statement kehta hai nahi le sakti. Seekh: jab items ek doosre ki jagah na le sakein, to baandhne wala item faisla karta hai, aur har item ko alag check karna hoga.

Doosra hai upari seema. Kai learners `hi = 10^9` likhte hain "kyunki input ka har number zyada se zyada `10^9` hai". Par jawab **hampers ki ginti** hai, input ki value nahi, aur `a[i] = 1` hone par wo `b[i] + k` ho sakta hai: `2 · 10^9` tak. `a = 1`, `b = 10^9`, `k = 10^9` wale test par aisa search `10^9` print karta hai. Seekh: `hi` ko problem se nikaalo, yahan `(b[i] + k) / a[i]`, ya kam se kam "jawab kitna bada ho sakta hai?" se, input numbers ke size se kabhi nahi.

Teesra hai check me overflow. Maan lo tum seema ko sabke liye `hi = 2 · 10^9` likhkar theek karte ho, aur `need` ko `k` se compare karne se pehle har term jodkar nikaalte ho. `10^9` ke paas ke andaaze aur `a[i] = 10^9` ke liye ek term lagbhag `10^18` hai. Aise 10 items hi `9.2 · 10^18`, sabse badi 64-bit value, se aage nikal jaate hain. Java me jod chupchaap ghoomkar negative number ban jaata hai, jo `≤ k` hai, to namumkin andaaza possible dikhta hai, aur jawab bahut bada aur galat aata hai. C++ me signed overflow undefined behaviour hai, to kuch bhi ho sakta hai. 2 ilaaj, aur hamara code dono use karta hai: tight `hi = min((b[i] + k) / a[i])` har `a[i] · x` ko zyada se zyada `2 · 10^9` rakhta hai, aur jaldi rukna `if (need > k) return false` jod ko `k + 2 · 10^9` se neeche rakhta hai. Akela koi bhi ek kaafi hai; dono milkar check ko surakshit rakhte hain chahe tum baad me seemaayein badlo.

> **Note:** Jo feasibility check kharch jodkar budget se compare karta hai, usme chalta total budget se aage jaate hi lauta do. Ye tez hai, aur overflow se sabse saral bachaav hai: total kabhi budget se bahut upar nahi jaata.

Ek lalchaane wala greedy bhi hai jo galat nahi hai par chhupa hua brute force hai: "ek baar me 1 hamper pack karo; jab koi item khatam ho, uska 1 aur unit khareedo; budget khatam hone par ruko". Ye sahi jawab deta hai, kyunki ye har item ki theek kami khareedta hai, par har kadam par 1 hamper badhta hai, to ye `x = 1, 2, 3, ...` aazmaane jitna hi dheema hai. Ise pehchaanne ka accha tarika: agar tumhare loop ke rounds ki ginti jawab ke barabar hai, aur jawab `10^9` ho sakta hai, to idea bahut dheema hai chahe har round O(1) ho.

Chautha, chhota jaal `≤` ki jagah `<` hai. Example 1 13 hampers ke liye theek `k = 60` units kharch karta hai. `short(x) < k` ke saath search 13 ko thukra dega aur 12 print karega. Statement kehta hai "`k` tak", to poora kharch karna allowed hai.

**C++: jaldi rukne wala check, aur closed search.**

```cpp
bool can_pack(long long x) {
    long long need = 0;
    for (int i = 0; i < n; i++) {
        long long want = a[i] * x;
        if (want > b[i]) {
            need += want - b[i];
            if (need > k) return false;
        }
    }
    return true;
}

long long lo = LLONG_MAX, hi = LLONG_MAX;
for (int i = 0; i < n; i++) {
    lo = min(lo, b[i] / a[i]);
    hi = min(hi, (b[i] + k) / a[i]);
}
long long ans = lo;
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    if (can_pack(mid)) { ans = mid; lo = mid + 1; }
    else hi = mid - 1;
}
cout << ans << "\n";
```

`a`, `b` aur `k` `long long` hain, to `a[i] * x` aur `b[i] + k` 64 bits me bante hain. Agar `a` ek `vector<int>` aur `x` ek `int` hota, to `a[i] * x` ek `int` product hota aur store hone se pehle overflow ho jaata, stage ki galti "`(long) a * b` placement".

**Java: wahi.**

```java
static boolean canPack(long x) {
    long need = 0;
    for (int i = 0; i < n; i++) {
        long want = a[i] * x;
        if (want > b[i]) {
            need += want - b[i];
            if (need > k) return false;
        }
    }
    return true;
}

long lo = Long.MAX_VALUE, hi = Long.MAX_VALUE;
for (int i = 0; i < n; i++) {
    lo = Math.min(lo, b[i] / a[i]);
    hi = Math.min(hi, (b[i] + k) / a[i]);
}
long ans = lo;
while (lo <= hi) {
    long mid = lo + (hi - lo) / 2;
    if (canPack(mid)) { ans = mid; lo = mid + 1; }
    else hi = mid - 1;
}
System.out.println(ans);
```

`a` aur `b` `long[]` hain aur `k` ek `long` hai, `in.nextLong()` se padha. Yahan saari divisions non-negative numbers ki hain, to 0 ki taraf round karna aur neeche round karna ek hi baat hai.

## Code likho

Agar check aur seemaayein saaf hain, to code chhota hai. Pehle sanity checks:

- Kya check `need ≤ k` hai (theek `k` kharch karna allowed hai)?
- Kya check sirf **positive** kamiyaan (`want > b[i]`) jodta hai, kisi ameer item ke faltu units kabhi nahi?
- Kya ye `need > k` hote hi rukta hai?
- Kya `a`, `b`, `k`, `x` aur `need` sab 64-bit hain?
- Kya `lo = min(b[i] / a[i])` aur `ans = lo` hai, taaki 0 ya `lo` wala jawab sambhle?
- Kya `hi = min((b[i] + k) / a[i])` hai, `10^9` nahi?

[[code-tabs]]

Sab 5 programs 2 seemaayein 1 pass me nikaalte hain, phir jaldi rukne wale check ke saath closed search chalaate hain. Python version kamiyaan `map(sub, map(mul, a, repeat(x, n)), b)` se banata hai aur sirf positive wali jodta hai; Python integers kabhi overflow nahi hote, to use jaldi rukne ki zaroorat nahi, aur built-in tools `10^5` items par lagbhag 31 passes ko tez rakhte hain. JavaScript me yahan har number lagbhag `3 · 10^9` se neeche rehta hai (har product zyada se zyada `b[i] + k` hai, aur jod `k` ke theek baad ruk jaata hai), exact range 2^53 ke bahut andar.

## Jaancho aur seekho

Sample 1 par code chalaate hain aur range ko chhota hote dekhte hain.

[[visual:hamper-search-dry-run]]

Range `4..16` se shuru hoti hai. 10 aur 13 hampers fit hote hain (13 saare 60 khareede units use karta hai), 15 aur 14 nahi. 4 checks ke baad range khaali hai aur jawab 13 hai.

**Time complexity:** O(n log V), jahan `V = hi - lo` zyada se zyada lagbhag `2 · 10^9` hai. Ye zyada se zyada `10^5` items ke lagbhag 31 checks hain, lagbhag 3 · 10^6 kadam. Brute force ko `answer · n` chahiye, jo 10^13 se aage ja sakta hai.

**Space complexity:** 2 lists ke liye O(n).

Dilchasp observations:

- **"Budget ke andar sabse badi ginti" answer par search ka classic hai.** `x` ka kharch ek jod hai jo `x` ke saath sirf badhta hai.
- **Baandhne wala item faisla karta hai,** kul stock nahi. Isiliye milaana galat hai.
- **Seemaayein kahaani se aati hain.** `lo` wo hai jo akela godown deta hai; `hi` wo hai jo har item poore budget ke saath de sakta.
- **Jaldi nikalna ek saath speed ki trick aur suraksha ki trick hai.** Ye check ko "hamesha n kadam" se "budget toote to ruko" bana deta hai, aur chalte jod ko simit rakhta hai.
- **Jawab har input number se bada ho sakta hai.** Zyada se zyada `10^9` ke inputs se `2 · 10^9`.
- **Check khud ek chhota greedy hai.** Tay `x` ke liye chunne ko kuch nahi: har gayab unit khareedna hai, aur koi faltu unit madad nahi karta. Answer par search ki kai problems aisi dikhti hain: mushkil chunaav target hai, aur target tay hote hi sabse accha kadam majboori hai.

Humne kaise test kiya:

- Brute force ne, 1, 2, 3, ... hampers aazmaakar, chhote jawab wala har test check kiya.
- Jin tests me 1 item khaali ya lagbhag khaali hai, jabki baaki bahut hain, wo milaane wala formula pakadte hain.
- `a = 1`, `b = 10^9`, `k = 10^9` wale test ka jawab `2 · 10^9` hai aur ye `hi = 10^9` pakadta hai.
- Jin tests me har item ka `a[i] = 10^9` hai aur seema dheeli hai, wo `10^18` ke paas products banaate hain aur bina jaldi ruke wala jod pakadte hain.
- Jin tests me jawab theek `k` kharch karta hai wo `≤` ki jagah `<` pakadte hain.
- `k = 0`, khaali godown, aur 0 jawab wale tests.
- Lagbhag `10^8` jawab wale bade tests ek-ek karke chalne wale brute force ko kai seconds chalaate hain.

Aam galtiyan:

- Sab units ko saath milaa dena.
- `hi` ko jawab ki asli range ki jagah input limits (`10^9`) se lena.
- `k` se compare karne se pehle saari kamiyaan jodna: overflow, stage ki pehli aam galti.
- 2 `int` factors ke saath `a[i] * x` likhna: stage ki galti "`(long) a * b` placement".
- `need < k` use karna aur poora budget kharch karne wale case ko thukraana.
- `lo` aur `ans` ko 1 se shuru karna aur 1 print karna jab 1 hamper bhi fit na ho.
- `a[i]` check kiye bina seemaaon me bhaag dena (yahan `a[i] ≥ 1` guaranteed hai, par jis variant me koi item optional ho, wahan `a[i] = 0` `b[i] / a[i]` ko crash kar dega).

Answer par search S4 ke chapter **Binary search on the answer** me sikhaaya gaya tha (jaise `tempo-capacity-in-d-days`, `marigold-garlands-by-day` aur `ladoo-batch-by-time`), aur mehenge jod ko jaldi rokne ki aadat usi chapter ke checks se aati hai. Yahan naya hai items ke beech saajha budget: har check ek chhota greedy tathya hai, "theek utna khareedo jitna gayab hai, usse zyada nahi".

Interview follow-ups:

- **Agar har item ki apni keemat ho, aur `k` units ki jagah paisa ho?** Check `sum of price[i] · max(0, a[i] · x - b[i]) ≤ k` ban jaata hai; ye ab bhi monotone hai, to wahi search chalta hai. 3-factor products me overflow ka dhyaan rakho.
- **Agar alag budgets `k` wali kai queries hon?** Items ko `b[i] / a[i]` se sort karo; tay `x` ke liye kami un items par ek saadha formula hai jinka `b[i] / a[i] < x`. Us order par prefix sums ke saath har check O(log n) hai, aur har query O(log n · log V).
- **Agar hamper tumhari pasand ka 1 item chhod sake?** Tab har `x` ke liye tum sabse badi kami wala item jod se hata sakte ho. Check ab bhi monotone aur ab bhi O(n) hai.
- **Agar dukaan `k` baantne ka sabse sasta tarika bhi chahe?** Aakhri `x` ke liye har item ki theek kami khareedna majboori hai; kuch bhi barbaad na karne wala sirf 1 tarika hai.
- **Agar wholesaler item `i` sirf `c[i]` units ke packs me beche, aur `k` packs ginta ho?** Tab item `i` ka kharch `ceil(max(0, a[i] · x - b[i]) / c[i])` packs hai. Upar round karna bade `x` ko kabhi sasta nahi banata, to check ab bhi monotone hai aur wahi search chalta hai; `s ≥ 0` ke liye upar round karna `(s + c[i] - 1) / c[i]` likho.

**Revision card:** `x` ko `[min(b[i] / a[i]), min((b[i] + k) / a[i])]` me search karo, `ans = lo`; 64 bits me jaldi rukne ke saath `sum of max(0, a[i] · x - b[i]) ≤ k` check karo; O(n log V); items ko kabhi mat milaao; `hi` `10^9` nahi hai.

**Jab budget kahin bhi kharch ho sake, to ek baar me 1 `x` ke liye poochho "kya `x` ka kharch utha sakte hain?": sirf gayab wala jodo, budget toot-te hi ruko, aur binary search ko pass hone wala sabse bada `x` dhoondhne do.**
