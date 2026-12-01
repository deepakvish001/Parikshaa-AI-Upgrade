## Samasya

**Ek seat chart `a` diya hai, `0..n - 1` ka ek permutation, jisme seat `i` wala student seat `a[i]` par jaata hai. Har `i` ke liye `b[i] = a[a[i]]` print karo: chart 2 baar use hone ke baad har student kahan baithta hai.**

```
Input:
5
2 4 3 0 1

Output:
3 1 0 2 4
```

Jo student seat 0 se shuru hota hai wo pehle Monday seat `a[0] = 2` par jaata hai. Doosre Monday chart seat 2 par baithe student ko seat `a[2] = 3` par bhejta hai. To `b[0] = 3`. Baaki seats bhi aise hi chalti hain: `b[1] = a[4] = 1`, `b[2] = a[3] = 0`, `b[3] = a[0] = 2`, `b[4] = a[1] = 4`.

## Samasya samjho

Turant code par mat koodo. Kaam khud 1 line ka hai, isliye asli mehnat ye pakka karne me hai ki us line ka matlab kya hai aur uske peeche interviewer kya chahta hai.

Chart ek **move rule** hai: "jo seat `i` par baitha hai wo seat `a[i]` par jaata hai". Ise 2 baar use karna matlab rule lagao, phir nayi seat par dobara lagao. Agar student seat `i` par hai, to 1 Monday ke baad wo seat `a[i]` par hai. Ab rule seat `a[i]` ko dekhta hai aur uske student ko `a[a[i]]` par bhejta hai. `b[i] = a[a[i]]` ki poori kahani yahi hai.

Ye raha Sample 1 ek table me:

| i | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| a[i] (1 Monday ke baad) | 2 | 4 | 3 | 0 | 1 |
| a[a[i]] (2 Mondays ke baad) | 3 | 1 | 0 | 2 | 4 |

Aakhri row bharne ke liye beech wali row ki value dekho aur use usi beech wali row me index ki tarah use karo. Column 0 ke liye beech wali row 2 kehti hai, aur beech wali row ka column 2 kehta hai 3.

**Ek picture jo madad karti hai.** Seats ko dots banao aur chart ko arrows: seat `i` se seat `a[i]` tak ek arrow. Kyunki har seat se theek 1 arrow nikalta hai aur theek 1 arrow aata hai, arrows band loops banate hain, jinhe cycles kehte hain. Sample 1 me loops hain `0 → 2 → 3 → 0` aur `1 → 4 → 1`. Chart 2 baar use karna matlab 1 ki jagah 2 arrows follow karna. Loop `0 → 2 → 3 → 0` par 0 se 2 arrows 3 tak pahunchte hain, 2 se 2 arrows 0 tak, aur 3 se 2 arrows 2 tak. Length 2 wale loop `1 → 4 → 1` par 2 arrows har student ko ghar le aate hain. Ye picture Sample 2 ko turant samjhaati hai: sirf swaps se bana chart length 2 ke loops ka set hai, isliye 2 Mondays use undo kar dete hain.

**To mushkil kahan hai?** Doosri list `b` ke saath koi mushkil nahi: 1 loop me `b[i] = a[a[i]]`, O(n) time, aur ye yahan har test pass karta hai. Ye problem in-place tricks wale chapter me us follow-up ki wajah se hai jo interviewer agla poochhta hai: **"Ab ise doosri list ke bina karo. O(1) extra space use karo aur jawab `a` ke andar hi chhodo."** Yahin log atakte hain, aur yahi skill ye editorial sikhata hai.

> **Note:** Judge kuch sau kilobytes ki extra memory naap nahi sakta, isliye doosre array wala solution accept hota hai. Agar time kam hai to pehle wahi likho. Phir in-place version seekho, kyunki interview me doosra array hi aksar wo cheez hai jise hataane ko kaha jaata hai.

Hal ka dhaancha, hal jaane se pehle:

```
read n and a[0..n-1] -> rewrite every a[i] into b[i], using only a -> print a on 1 line
```

### Input ke sawaal

- Kitni seats? **1 se 10^5 tak.**
- Seats 0 se numbered hain ya 1 se? **0 se.** Indexes aur values dono `0..n - 1` me hain, isliye value ko seedha index ki tarah use kar sakte hain.
- Kya 2 values barabar ho sakti hain? **Nahi.** Chart ek permutation hai: har seat theek ek baar use hoti hai.
- Kya student apni seat par reh sakta hai? **Haan,** `a[i] = i` allowed hai. Tab `b[i] = a[i] = i`.

### Output ke sawaal

- Kya print hota hai? **`n` numbers wali 1 line, pehle `b[0]`.**
- Kya `b` bhi permutation hai? **Haan.** Permutation ko 2 baar lagaana phir bhi permutation hai: koi 2 students ek seat par nahi pahunchte.
- Numbers kitne bade ho sakte hain? Har print hone wali value `n` se chhoti hai, to output chhota hai. **Par in-place method ke beech me cells lagbhag `n · n = 10^10` tak badhte hain**, jo 32-bit `int` me nahi aata. Is par wapas aayenge.

Ab hum kaam jaante hain. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch charts haath se solve karte hain.

**Example 1:** Sample 1, `a = 2 4 3 0 1` → `3 1 0 2 4`.

**Kyun ye example?** Isme right jaane wale students (`a[0] = 2`, `a[1] = 4`) aur left jaane wale students (`a[3] = 0`, `a[4] = 1`) dono hain. Left moves zaroori hain: jab hum seat 3 process karenge to seat 0 dekhenge, jo hum pehle hi process kar chuke. Laaparwah in-place method theek yahin tootta hai.

**Example 2:** `a = 1 0 3 2` → `0 1 2 3`.

**Kyun ye example?** Har student ek partner ke saath swap karta hai. 2 baar kiya swap khud ko undo kar deta hai, isliye jawab hai "sab wapas". Ye dikhata hai ki `b` `a` se bahut alag ho sakta hai, jabki dono permutations hain.

**Example 3:** `a = 1 2 0` → `2 0 1`.

**Kyun ye example?** Ye rotation hai: har koi 1 seat right jaata hai, aur aakhri wala ghoom kar seat 0 par. 2 Mondays ke baad har koi 2 seats chal chuka hai. Iska andaaza lagana aasaan hai, to code ke liye ye jaldi wala check hai.

**Example 4:** `a = 5 0 1 2 3 4` → `4 5 0 1 2 3`.

**Kyun ye example?** Har student 1 seat left jaata hai, to har `i ≥ 1` ke liye `a[i] = i - 1`. Jab hum seat `i` process karte hain, jo seat hum dekhte hain, `a[i]`, wo hamesha 1 left hai: hamesha ek seat jo hum process kar chuke. Jo in-place method purani value ko nayi se alag nahi kar sakta wo yahan lagbhag har seat par fail hota hai.

Chalo seat 0 se shuru karke Example 1 ko doosri list ke saath solve karte hain:

- `i = 0`: `a[0] = 2`, aur `a[2] = 3`. To `b[0] = 3`.
- `i = 1`: `a[1] = 4`, aur `a[4] = 1`. To `b[1] = 1`.
- `i = 2`: `a[2] = 3`, aur `a[3] = 0`. To `b[2] = 0`.
- `i = 3`: `a[3] = 0`, aur `a[0] = 2`. To `b[3] = 2`.
- `i = 4`: `a[4] = 1`, aur `a[1] = 4`. To `b[4] = 4`.

Observations:

- **Har `b[i]` ko `a` se 2 reads chahiye:** `a[i]` aur phir `a[a[i]]`. Dono **original** chart ke reads hain.
- **Cell `a[k]` kai baar padha jaata hai.** Wo `i = k` par padha jaata hai (`a[i]` ki tarah), aur phir us seat `i` ke liye jiska `a[i] = k` hai (`a[a[i]]` ki tarah). Kyunki `a` permutation hai, aisa theek 1 `i` hai.
- **Wo doosra read `k` ke process hone ke baad aa sakta hai.** Example 1 me `a[0]` `i = 3` par dobara padha jaata hai, seat 0 ho jaane ke baad.
- **Saari values `n` se chhoti hain.** Yahi chhoti si baat in-place trick ko mumkin banati hai.

**Pehle ek galat mod.** "Doosri list nahi" ki pehli natural koshish hai jawab seedha `a` me likhna:

```
for i = 0 .. n-1:
    a[i] = a[a[i]]
```

Example 1 par: `i = 0` `a[0] = a[2] = 3` set karta hai. `i = 1` `a[1] = a[4] = 1` set karta hai. `i = 2` `a[2] = a[3] = 0` set karta hai. Ab `i = 3`: ye `a[3] = 0` padhta hai, phir `a[0]`, jo ab **3** hai, original 2 nahi. To ye `a[3] = 3` likhta hai. **Par ye galat jawab deta hai!** Sahi `b[3]` 2 hai. Jo value chahiye thi wo 3 steps pehle mit chuki thi. **Seekh: jab tum usi array me likhte ho jisse abhi padh rahe ho, to har baad wale read ko purani value dikhni chahiye. Overwrite use kho deta hai.**

**Doosra galat mod.** "To chalo right se left chalte hain, taaki jo cells padhein wo abhi likhe na gaye hon." Ise Example 1 par `i = 4` se neeche chalao: `i = 4` `a[1]` padhta hai, abhi original, theek. `i = 3` `a[0]` padhta hai, abhi original, theek. `i = 2` `a[3]` padhta hai, jo humne `i = 3` par likha. Phir toota. **Seekh: permutation lookups ko left aur right dono taraf bhejta hai, isliye koi bhi loop order likhe gaye cell ko padhne se nahi bachata. Har cell ko nayi value milne ke baad bhi apni purani value yaad rakhni hogi.**

### Brute force

Pehle imaandaar O(n) solution extra space ke saath, kyunki ye sahi hai aur accept hota hai:

```
b = new list of size n
for i = 0 .. n-1: b[i] = a[a[i]]
print b
```

Ye `n` extra cells use karta hai. Interview version ke liye yahi hissa hataana hai.

Ab sach me slow idea, jo log kahani ko bahut seedhe follow karke likhte hain. Ek list `occ` rakho jahan `occ[s]` seat `s` par baitha student hai, aur har Monday act out karo: har student ke liye **row me dhoondho** ki wo kis seat par hai, phir use `a[seat]` par bhejo. Aakhir me har student ki seat batane ke liye row phir dhoondho.

```
occ[s] = s for all s
repeat 2 times:
    for each student st:
        s = the seat with occ[s] == st     (scan the row)
        next[a[s]] = st
    occ = next
for each student st: print the seat s with occ[s] == st (scan again)
```

Ye sahi hai: ye har student ko theek chart ke hisaab se 2 baar hilata hai. Par har search `n` seats tak scan karta hai, average lagbhag `n / 2`. `n` searches ke 3 rounds hain, to `n = 10^5` ke liye lagbhag `3 · n^2 / 2 = 1.5 · 10^10` steps. C++ me ye 1 second limit ke saamne 7 seconds se zyada leta hai.

Barbaadi kahan hai? Search ye jawab deta hai ki "student `st` kahan baitha hai?", par humein students ko naam se track karne ki zaroorat hi nahi thi. Humein sirf chahiye tha "seat `i` wala student kahan pahunchta hai", aur `a[a[i]]` 2 array reads me seedha ye batata hai.

### Optimal

Hum chahte hain ki 1 cell kuch der ke liye 2 numbers rakhe: **purani** value (baad ke reads ko abhi chahiye) aur **nayi** value (jawab). Dono `0..n - 1` me hain. To hum unhe base `n` me likhe number ke 2 digits ki tarah pack kar sakte hain:

```
cell = old + new * n
old  = cell % n
new  = cell / n
```

Ye sahi kyun unpack hota hai? `new * n` `n` ka multiple hai, aur `old` `n` se chhota hai. To `n` se divide karne par quotient `new` aur remainder `old` milta hai, kuch bhi mix nahi hota. Ye wahi wajah hai jisse number 47 me 4 tens aur 7 ones kabhi confuse nahi hote: ones digit hamesha 10 se neeche hai.

**Pass 1.** `i = 0, 1, ..., n - 1` ke liye:

```
a[i] += (a[a[i]] % n) * n
```

2 baatein is line ko safe banati hain:

- **Jab hum `i` par pahunchte hain tab `a[i]` abhi purana hai.** Pass 1 step `i` par sirf cell `i` badalta hai, aur `i` se pehle ke steps ne sirf `i` se pehle ke cells badle. To step `i` par cell `i` achhoota hai aur `a[i]` asli seat number hai, ek valid index.
- **`a[a[i]]` pehle se badla ho sakta hai.** Agar `a[i] < i`, to us cell ko pehle hi apna naya hissa mil chuka. `% n` lene se naya hissa hat jaata hai aur uski purani value milti hai, jo theek wahi original `a[a[i]]` hai jo chahiye. Agar `a[i] ≥ i`, to cell achhoota hai aur `% n` kuch nahi badalta. Dono tarah `% n` sahi hai.

**Pass 2.** Har `i` ke liye: `a[i] /= n`. Ye purana hissa hata deta hai aur naya hissa, `b[i]`, rakhta hai.

Chalo Example 1 ko `n = 5` ke saath chalate hain:

| step | i | a[i] (old) | a[a[i]] pehle | % 5 | a[i] baad me |
|---|---|---|---|---|---|
| 1 | 0 | 2 | a[2] = 3 | 3 | 2 + 3 · 5 = 17 |
| 2 | 1 | 4 | a[4] = 1 | 1 | 4 + 1 · 5 = 9 |
| 3 | 2 | 3 | a[3] = 0 | 0 | 3 + 0 · 5 = 3 |
| 4 | 3 | 0 | a[0] = 17 | 2 | 0 + 2 · 5 = 10 |
| 5 | 4 | 1 | a[1] = 9 | 4 | 1 + 4 · 5 = 21 |

Pass 1 ke baad array `17 9 3 10 21` hai. Step 4 dekho: ye `a[0] = 17` padhta hai, ek pehle se badla cell, aur `17 % 5 = 2` original `a[0]` wapas deta hai. Yahi wo pal hai jahan seedha overwrite fail hua tha. Step 3 ek shaant case dikhata hai: nayi value 0 hai, to cell 3 hi rehta hai, aur ye theek hai, kyunki `3 % 5 = 3` (old) aur `3 / 5 = 0` (new).

Pass 2: `17 / 5 = 3`, `9 / 5 = 1`, `3 / 5 = 0`, `10 / 5 = 2`, `21 / 5 = 4`. Array `3 1 0 2 4` hai, expected output.

Ab Example 4, `a = 5 0 1 2 3 4`, `n = 6`, wo chart jahan har lookup ek pehle se badle cell par jaata hai (pehle wale ko chhod kar):

- `i = 0`: `a[0] = 5`, `a[5] = 4` (achhoota), to `a[0] = 5 + 24 = 29`.
- `i = 1`: `a[1] = 0`, `a[0] = 29`, `29 % 6 = 5`, to `a[1] = 0 + 30 = 30`.
- `i = 2`: `a[2] = 1`, `a[1] = 30`, `30 % 6 = 0`, to `a[2] = 1 + 0 = 1`.
- `i = 3`: `a[3] = 2`, `a[2] = 1`, `1 % 6 = 1`, to `a[3] = 2 + 6 = 8`.
- `i = 4`: `a[4] = 3`, `a[3] = 8`, `8 % 6 = 2`, to `a[4] = 3 + 12 = 15`.
- `i = 5`: `a[5] = 4`, `a[4] = 15`, `15 % 6 = 3`, to `a[5] = 4 + 18 = 22`.

Pass 2 deta hai `29 / 6 = 4`, `30 / 6 = 5`, `1 / 6 = 0`, `8 / 6 = 1`, `15 / 6 = 2`, `22 / 6 = 3`: array `4 5 0 1 2 3`. Sahi, aur 6 me se 5 lookups ne badla hua cell padha.

> **Note:** Packing isliye chalti hai kyunki har value `n` se neeche hai. Agar values kisi bade `M` tak ja sakti, to tum `n` ki jagah `M + 1` se multiply karte. Rule ye hai: multiplier har store ki gayi purani value se bada hona chahiye, taaki purani value kabhi quotient me na rise.

**Cycles follow kyun na karein?** Arrow wali picture ek aur in-place method sujhaati hai: har loop ek baar chalo aur har value ko usme 2 steps aage khiskao. Ye chalta hai, par isse pata hona chahiye ki kaunsi seats handle ho chuki hain, har seat ke liye ek "visited" mark, aur khiskaana bhi temporary values ke saath dhyaan maangta hai. Us mark ke liye jagah banana humein wapas cells ke andar extra jaankari rakhne par le aata hai. Offset trick ye sab 2 saade loops me bina kisi special case ke karti hai, isliye wahi standard jawab hai. Cycle walk phir bhi jaanne laayak hai, kyunki jab chart bahut baar use ho to wahi sahi auzaar hai (aakhir ke follow-ups dekho).

**Cells kitne bade hote hain?** Sabse bada packed cell `(n - 1) + (n - 1) · n = n^2 - 1` hai. `n = 10^5` ke liye ye lagbhag `10^10` hai. 32-bit `int` `2,147,483,647` tak rakhta hai, lagbhag `2.1 · 10^9`, to `n` lagbhag 46,340 paar karte hi `int` overflow hota hai. **C++ me `long long` aur Java me `long` use karo.** Python me integers kabhi overflow nahi hote, aur JavaScript me lagbhag `9 · 10^15` tak har poora number exact hai, to dono safe hain.

**C++.**

```cpp
vector<long long> a(n);
for (int i = 0; i < n; i++) cin >> a[i];
for (int i = 0; i < n; i++) {
    a[i] += (a[a[i]] % n) * n;
}
for (int i = 0; i < n; i++) {
    a[i] /= n;
}
```

`a[i]` index ki tarah tab use hota hai jab wo abhi purana hai, to wo `n` se neeche aur safe hai. Product `(a[a[i]] % n) * n` `long long` me banta hai kyunki `a[a[i]]` `long long` hai.

**Java.**

```java
long[] a = new long[n];
for (int i = 0; i < n; i++) a[i] = in.nextLong();
for (int i = 0; i < n; i++) {
    a[i] += (a[(int) a[i]] % n) * n;
}
for (int i = 0; i < n; i++) {
    a[i] /= n;
}
```

Java ko `long` ko index banane ke liye cast `(int) a[i]` chahiye. Java me agar tum `int[] a` rakho, to overflow par kuch crash nahi hota: value ghoom jaati hai aur program chupchaap galat seats print karta hai.

**Ye sahi kyun hai?** Pass 1 ke baad har `i` ke liye `a[i] = old_i + a_old[old_i] · n`, jahan `old_i` original `a[i]` hai. Humne har step par dikhaya ki index ki tarah use hote waqt `a[i]` abhi purana tha, aur `% n` dekhe gaye cell ki original value wapas deta hai. Pass 2 `n` se divide karta hai; kyunki `old_i < n`, quotient theek `a_old[old_i] = a_old[a_old[i]] = b[i]` hai.

**Complexity boxes.** Search simulation O(n^2) hai. Doosri list wala version O(n) time aur O(n) extra space hai. Offset trick O(n) time aur O(1) extra space hai: saade arithmetic ke 2 passes, koi naya array nahi. Hum O(n) time se behtar nahi kar sakte kyunki kam se kam `n` numbers padhne aur print karne hain.

## Code likho

Agar packing ka idea aur table saaf hain, to code chhota hai. Pehle sanity checks:

- Kya array 64-bit hai (`long long` / `long`)?
- Pass 1 me kya index `a[i]` us line par `a[i]` badalne se **pehle** padha jaata hai? (`a[i] += ...` me right side pehle evaluate hoti hai, to haan.)
- Kya dekha gaya value `% n` se padha jaata hai, `/ n` se nahi aur seedha nahi?
- Kya multiplier `n` hai, har purani value se bada?
- Kya pass 2 har cell ko divide karta hai, un cells ko bhi jinki nayi value 0 hai?
- Kya `n` numbers 1 line par, single spaces se alag, print hote hain?

**2 alag loops kyun?** Pack karne ke turant baad, usi loop me `n` se divide karne ka mann karta hai. Mat karo. Divide ho chuka cell sirf apni nayi value rakhta hai, aur baad ka step jo use `% n` se dekhe wo nayi seat ko purani samajh kar padhega. Kisi bhi cell ka purana hissa hatne se pehle Pass 1 har cell ke liye poora hona chahiye. In-place encoding ka general rule yahi hai: pehle sab kuch packed form me likho, phir sab decode karo.

**Input size ke baare me.** Sabse bade tests me `10^5` numbers hain, har ek 5 digits tak, lagbhag 590 KB andar aur utna hi bahar. Isliye C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, Java chhoti `In` class (`StringTokenizer` ke saath ek `BufferedReader`) use karta hai, aur dono print karne se pehle poori output line 1 string me banate hain.

**Simple version ke against test karo.** In-place trick par bharosa karne ka sabse achha tareeka stress test hai: ek chhota script jo `n` 8 tak ke random permutations banaye, tumhara in-place code aur 1-line `b[i] = a[a[i]]` version chalaye, aur pehle farak par ruke. Chhote cases haath se trace karna aasaan hai. Aisa loop missing `% n` aur `/ n` wali chook kuch hi koshishon me pakad leta hai. Ye `int` overflow **nahi** pakdega, kyunki chhota `n` chhote cells deta hai; uske liye jaan-boojh kar bada `n` chahiye, isliye hidden tests me `n = 10^5` hai.

**Overflow kaisa dikhta hai.** Maano `n = 10^5`, `a[0] = 99999` aur `a[99999] = 99998`. Pass 1 `i = 0` par chahta hai `a[0] = 99999 + 99998 · 100000 = 9,999,899,999`. Java `int` me ye ghoom kar `9,999,899,999 - 2 · 2^32 = 1,409,965,407` ban jaata hai, aur pass 2 phir `99998` ki jagah `14099` print karta hai. Koi exception nahi, koi warning nahi, bas ek galat seat.

[[code-tabs]]

C++ aur Java code line-by-line milte hain: `n` aur chart padho, pass 1 old + new pack karta hai, pass 2 naya hissa rakhta hai, print. C version `long long` aur ek output buffer ke saath wahi hai. JavaScript version cells ko `Float64Array` me rakhta hai, jahan `10^10` tak har value exact poora number hai. Python version wahi hai jise neeche ka dry run follow karta hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain. Hum dekhte hain ki pass 1 me har cell apni packed value leta hai, phir pass 2 me apna purana hissa kho deta hai.

[[visual:seat-chart-offset-dry-run]]

Pass 1 chart `2 4 3 0 1` ko `17 9 3 10 21` banata hai, aur pass 2 use `3 1 0 2 4`.

**Time complexity:** O(n): array par 2 passes, har step kuch arithmetic operations. `n = 10^5` ke liye ye lagbhag `2 · 10^5` steps hain, search simulation ke lagbhag `1.5 · 10^10` ke saamne.

**Space complexity:** Input array ke alawa O(1) extra. Doosri list wala version O(n) extra use karta hai aur yahan wo bhi accept hota hai.

Dilchasp observations:

- **Agar bound pata ho to 1 cell 2 numbers rakh sakta hai.** Kyunki har value `n` se neeche hai, `old + new · n` dono ko bina nuksaan rakhta hai. Ye lesson ke `a[i] += n` wale marking jaisa hi "offset" idea hai, bas ab ek mark ki jagah poora number le ja raha hai.
- **Process karne ka order sahi-pan ke liye maayne nahi rakhta.** Left se right, right se left ya koi bhi order chalta hai, kyunki `% n` hamesha purani value wapas deta hai aur `a[i]` khud apne step tak achhoota rehta hai.
- **Index read aur value read alag hain.** `a[i]` index ki tarah use hota hai aur purana hona chahiye; `a[a[i]]` value ki tarah use hota hai aur packed ho sakta hai. 2 roles ko milaana hi bugs ki jad hai.
- **Cells `n^2` tak badhte hain.** In-place packing memory ke badle bade numbers leti hai, isliye type bhi bada hona chahiye.

Humne kaise test kiya:

- Simple `b[i] = a[a[i]]` version ne har chhota test check kiya.
- Jin charts me sab left jaate hain unme lagbhag har lookup badle cell par padta hai: wo missing `% n` aur uski jagah `/ n` padhna pakadte hain.
- `n = 10^5` wale random permutations, 1 badi cycle aur poore rotations cells ko lagbhag `10^10` tak le jaate hain, jo `int` ko pakadta hai.
- Identity chart (koi nahi hilta), ulti row aur swaps ke jode check karte hain ki `b` `a` ke barabar, ya identity, ho sakta hai.
- `n = 1` aur `n = 2` sabse chhoti rows check karte hain.
- `n = 10^5` wale bade random charts O(n^2) search ko pakadte hain.

Aam galtiyan:

- In-place `a[i] = a[a[i]]` likhna, jo pehle se overwrite hui values padhta hai.
- Dekhe gaye cell ko `% n` ke bina padhna, to packed number ko seat samajh kar use karna.
- Jahan `% n` chahiye wahan `/ n` likhna: `/ n` naya hissa hai, purana nahi.
- Cells ko 32-bit `int` me rakhna.
- Pass 2 bhoolna, to packed numbers print ho jaate hain.

Is chapter ke related problems: `count-values-in-place` (wahi offset marking, doosri value rakhne ki jagah ginne ke liye), `cyclic-sort-roll-calls` (index as hash: har value us cell me jaati hai jiska naam wo leti hai) aur `min-swaps-permutation-sort` (permutation ki cycles, is chart ke peeche ka dhaancha).

Interview follow-ups:

- **Agar chart `k` baar use ho?** Chhote `k` ke liye in-place pass `k - 1` baar dohrao, O(n · k). Bade `k` ke liye permutation ki har cycle ek baar chalo: length `L` ki cycle par student usme `k mod L` steps chalta hai. Ye kisi bhi `k` ke liye O(n) hai.
- **Agar inverse, `inv[a[i]] = i`, in-place banana ho?** Wahi packing chalti hai: pass 1 me `a[a[i] % n] += i · n` karo, phir `n` se divide karo. Yahan index `% n` se padhna zaroori hai, kyunki `a[i]` pehle se packed ho sakta hai.
- **Kya baad me original chart wapas mil sakta hai?** Pass 2 se pehle `a[i] % n` original chart hai. Agar dono chahiye, to `b` ko `/ n` se padho aur `a` ko `% n` se rakho.
- **Agar values `0..n - 1` me nahi balki `0..M` me hon?** Multiplier `M + 1` use karo. Tab cells lagbhag `M^2` tak jaate hain, to type phir check karo.
- **Kya O(1) extra space yahan sach me behtar hai?** Ye `n` cells bachata hai, par input badal deta hai, bade numbers maangta hai aur padhne me mushkil hai. Ye trade-off zor se bolo: production code me doosra array aksar sahi choice hai; trick tight memory ke liye hai ya jab interviewer maange.

**Revision card:** pass 1: `a[i] += (a[a[i]] % n) * n`; pass 2: `a[i] /= n`; old = `% n`, new = `/ n`; O(n) time, O(1) extra; 64-bit cells (lagbhag `10^10`); kabhi bhi in-place `a[i] = a[a[i]]` nahi.

**Jab ek cell ko baad ke reads ke liye apni purani value deni ho aur nayi bhi rakhni ho, to dono ko kisi bhi value se bade multiplier ke saath pack karo: purani `%` se padho, nayi `/` se.**
