## Samasya

**`n` lamps ki row `0` (off) aur `1` (on) ki string ki tarah di hai. Ek press theek `k` bagal wale lamps badalta hai: block ka har lamp on se off ya off se on ho jaata hai. Sabse kam presses print karo jinke baad har lamp on ho, ya -1 agar ye nahi ho sakta.**

```
Input:
7 3
0110000

Output:
3
```

Lamps 1 se 3 press karo aur row `1000000` ban jaati hai. Lamps 2 se 4 press karo: `1111000`. Lamps 5 se 7 press karo: `1111111`. Ye 3 presses hain, aur 2 presses wala koi plan kaam nahi karta.

## Samasya samjho

Ye checkpoint problem hai, isliye statement nahi batata ki kaunsa tool lagana hai. Tools ke baare me sochne se pehle pakka karo ki tum task apne shabdon me keh sakte ho.

- Lamps ki ek row hai, aur har lamp on hai ya off.
- Ek press theek `k` lamps ka block chunta hai jo bagal-bagal khade hain, aur un sabko **flip** karta hai. Flip ka matlab "on karo" nahi hai. Block ke andar ka on lamp off ho jaata hai.
- Block row ke andar fit hona chahiye. `n = 7` aur `k = 3` ke saath block lamp 1, 2, 3, 4 ya 5 se shuru ho sakta hai, lamp 6 ya 7 se nahi.
- Hume end me har lamp on chahiye, jitne kam presses me ho sake.

Ye raha Sample 1 ek table ki tarah. Table ki har row ek press ke baad lamps ki state hai.

| baad me | lamp 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| shuru | 0 | 1 | 1 | 0 | 0 | 0 | 0 |
| press 1..3 | 1 | 0 | 0 | 0 | 0 | 0 | 0 |
| press 2..4 | 1 | 1 | 1 | 1 | 0 | 0 | 0 |
| press 5..7 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

Pehla press dekho. Lamps 2 aur 3 on the, aur press ne unhe off kar diya. Ye ek kadam peeche jaisa lagta hai, par koi aur choice thi hi nahi, jaise hum aage dekhenge.

> **Note:** "Badalta hai" dhyaan se padho. Agar press lamps ko sirf on karta aur kabhi off nahi, to jawab bas utne presses hote jitne saare off lamps ko cover karne ke liye chahiye. Flip ke saath ek press achha kaam bigaad sakta hai, aur yahi problem ko interesting banata hai.

Hal ka dhaancha, hal jaane se pehle:

```
read n, k and the string -> decide the presses in 1 pass from left to right -> print the count or -1
```

### Input ke sawaal

- Kitne lamps? **1 se 5 · 10^5 tak.**
- `k` kitna bada? **1 se `n` tak.** `k = 1` ke saath har press 1 lamp flip karta hai. `k = n` ke saath sirf 1 block hai, poori row.
- Row kaise di hai? **`0` aur `1` ki 1 string ki tarah, bina spaces ke.** Use string ki tarah padho, `n` alag numbers ki tarah nahi.
- Kya har lamp pehle se on ho sakta hai? **Haan.** Tab jawab 0 hai.

### Output ke sawaal

- Kya print karna hai? **1 integer: sabse kam presses, ya -1.**
- Ye kitna bada ho sakta hai? Sirf `n - k + 1` alag blocks hain. Hum dekhenge ki best plan me koi block kabhi do baar press nahi hota, to jawab zyada se zyada `n - k + 1` hai, yaani zyada se zyada `5 · 10^5`. `int` kaafi hai.
- -1 kab hota hai? Jab presses ka koi set kaam nahi karta. Sample 2 aisi ek row dikhata hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Ye review problem hai. Pehla kaam ise **pehchaanna** hai. Chalo statement jo batata hai wo ikattha karte hain aur dekhte hain ki har clue kis tool ki taraf ishaara karta hai.

**Clue 1: "ek press theek `k` lamps badalta hai jo ek doosre ke bagal me hain".** Ye ek **contiguous range** par update hai. Ranges par bahut se updates, jahan sirf aakhri state matter karti hai, **difference array** ka kaam hai: mark karo ki update kahan shuru hota hai aur kahan rukta hai, aur har position ko running total se nikaalo.

**Clue 2: "on off ban jaata hai, off on ban jaata hai".** Flip matlab "1 jodo aur result ko mod 2 me dekho". To running total ko count hone ki zaroorat nahi. Use sirf **even ya odd** hona chahiye, jo parity hai, aur parity XOR rakhta hai.

**Clue 3: "sabse kam presses".** "Sabse kam" shabd aksar bahut se plans par search ka matlab hota hai. Yahan kuch chhote facts plans ko ghata kar **theek 1** kar dete hain, aur use dhoondhne wala tareeka left se right chalta hai. Ek single greedy pass is module ki ek aam shakal hai.

Chalo in clues par bharosa karne se pehle chhote examples par haath se check karte hain.

**Example 1:** Sample 1, `n = 7`, `k = 3`, `0110000` → `3`.

**Kyun ye example?** Pehla press 2 on lamps ko off kar deta hai, to ye dikhata hai ki forced move bura lag sakta hai. Isme ek lamp bhi hai, lamp 2, jo kul do baar flip hota hai aur end me on rehta hai.

**Example 2:** `n = 4`, `k = 3`, `0100` → `-1`.

**Kyun ye example?** Ye impossible row ki sabse chhoti kism hai. Left-to-right walk lamp 3 par atak jaati hai, jahan 3 ke block ko lamps 3, 4 aur 5 chahiye, aur lamp 5 hai hi nahi.

**Example 3:** `n = 5`, `k = 5`, `00000` → `1`.

**Kyun ye example?** `k = n` ke saath sirf 1 block hai. Jawab 1 hai agar har lamp off hai, 0 agar har lamp on hai, aur kisi bhi mix ke liye -1.

**Example 4:** `n = 5`, `k = 3`, `01010` → `3`.

**Kyun ye example?** Yahan 2 presses lamp 3 ko ek saath cover karte hain. 2 active presses ke neeche lamp do baar flip hota hai, to wo waisa hi hai jaisa shuru me tha. Jo program count 2 rakhta hai aur use mod 2 lena bhool jaata hai, wo is row par galat ho jaata hai.

Chalo Example 1 lamp 1 se karte hain, aur har choice par sochte hain.

- **Lamp 1 off hai.** Kaunse presses lamp 1 ko badal sakte hain? Sirf wo block jo lamp 1 se shuru hota hai, kyunki baaki har block uske right se shuru hota hai. To us block ko odd baar press karna hoga. Press karo: `1000000`.
- **Lamp 2 ab off hai.** Kaunse presses abhi bhi lamp 2 ko badal sakte hain? Lamp 1 ya lamp 2 se shuru hone wale blocks. Lamp 1 ka block hum tay kar chuke: use dobara badalna lamp 1 ko tod dega. To lamp 2 se shuru hone wala block press karna hi hai. Press karo: `1111000`.
- **Lamp 3 on hai.** Use chhoone wala bacha hua akela press lamp 3 se shuru hota hai, aur use press karna lamp 3 ko off kar dega. To press mat karo.
- **Lamp 4 on hai.** Wahi soch: lamp 4 wala block press mat karo.
- **Lamp 5 off hai.** Lamp 5 wala block press karo, lamps 5 se 7: `1111111`.
- **Lamps 6 aur 7 on hain.** Koi press nahi.

3 presses. Dhyaan do ki kisi bhi point par hamare paas asli choice nahi thi.

Observations:

- **Presses ka order matter nahi karta.** Har press kuch lamps flip karta hai. Lamp end me on ya off is par hi depend karta hai ki kitne presses ne use cover kiya, is par nahi ki kis order me. To plan bas blocks ka set hai, har block ke presses ki ginti ke saath.
- **Ek block ko do baar press karna kuch nahi karta.** 2 presses same lamps ko do baar flip karte hain. Best plan me har block 0 ya 1 baar press hota hai.
- **Sabse left wale undecided lamp ke liye sirf 1 block bacha hai jo use badal sake.** Left se chalo. Jab hum lamp `i` par pahunchte hain, lamps `1..i-1` se shuru hone wale blocks pehle se tay hain. `i+1` ya aage se shuru hone wale blocks lamp `i` tak nahi pahunchte. To lamp `i` se shuru hone wala block hi akeli free choice hai jo lamp `i` ko chhooti hai, aur lamp `i` ki current state use tay karti hai.
- **To plan forced hai.** Theek 1 blocks ka set kaam karta hai, ya koi nahi. Greedy walk sirf ek achha plan nahi dhoondhti, wo akela plan dhoondhti hai, isliye uski ginti sabse kam hai.
- **Ye sirf end ke paas fail hota hai.** Agar lamp `i` off hai aur `i + k - 1 > n`, to block fit nahi hota, lamp `i` ko aur kuch theek nahi kar sakta, aur jawab -1 hai.

**Pehle ek galat mod.** Jo learner "saare lamps on karo" dekhta hai wo aksar off lamps gin leta hai, ya off lamps ke groups, aur har group ko `k` ke blocks se cover karne ki koshish karta hai. Example 1 me off lamps lamp 1 aur lamps 4 se 7 hain. Lamp 1 ko 1 block chahiye. Lamps 4 se 7 me 4 lamps hain, jinhe 3 ke 2 blocks chahiye. Ye 3 deta hai, sahi jawab, par kismat se. `k = 2` ke saath `0110` par off groups lamp 1 aur lamp 4 hain: 2 groups, to ye tareeka 2 presses kehta hai. Try karo. Lamps 1 se 2 press karo: `1010`. Lamps 3 se 4 press karo: `1001`. **Par ye galat jawab deta hai!** Lamps 1 se 2 wale press ne lamp 2 ko bhi off kar diya. Forced walk deti hai `0110` → press 1..2 → `1010` → press 2..3 (lamp 2 off hai) → `1100` → press 3..4 → `1111`: 3 presses. **Seekh: flip cover nahi hai. Press on lamps ko bhi badalta hai, isliye tumhe track karna hoga ki har press us lamp ke baad wale lamps ke saath kya karta hai jise tum theek kar rahe ho.**

**Doosra galat mod.** Koi greedy walk maan leta hai par jaldi ruk jaata hai: "jab lamp `i` off hai aur block fit nahi hota, to bache hue lamps press kar do aur use gin lo". Example 2 par ye -1 ki jagah 3 print karta hai. **Seekh: jo move rules allow nahi karte wo move hai hi nahi. Press ginne se pehle row ka kinaara check karo.**

### Brute force

Walk forced hai, to sabse simple sahi program usi ko follow karta hai aur lamps sach me flip karta hai:

```
presses = 0
for i = 1 .. n:
    if lamp[i] is off:
        if i + k - 1 > n: print -1 and stop
        presses += 1
        for j = i .. i + k - 1:
            flip lamp[j]
print presses
```

Upar ke observations se ye sahi hai: lamp `i` par string sachchi current state rakhti hai, kyunki har pehle ka press us par lag chuka hai.

Ye kitna slow hai? Har press `k` flips ka padta hai, aur `n - k + 1` tak presses ho sakte hain. Kaam lagbhag `(n - k + 1) · k` hai. Ye `k = n / 2` ke paas sabse bada hai: `n = 5 · 10^5` aur `k = 2.5 · 10^5` ke liye lagbhag `250001 · 250000 ≈ 6.25 · 10^10` flips. Is loop ka C++ version aise test par 20 seconds se zyada chalta hai, 1 second ki limit se bahut aage. `k = n / 2` wali random row bhi lagbhag `n / 4` presses karti hai, `3 · 10^10` flips.

Waste kahan hai? Ek press `k` lamps likhta hai, par walk sirf lamp `i` ko **padhti** hai aur phir lamp `i + 1` par chali jaati hai. Hume poori row up to date nahi chahiye. Hume har lamp par bas ye jaanna hai ki use odd presses cover karte hain ya even.

### Optimal

Yahan clue 1 aur clue 2 kaam aate hain. Lamps `i` se `i + k - 1` par press ek range update hai. Saare `k` lamps likhne ki jagah 2 marks likho:

- **Lamp `i` par:** yahan se ek aur press lamps cover karna shuru karta hai.
- **Lamp `i + k` par:** wo press yahan se lamps cover karna band karta hai.

Phir ek running value `cur` ke saath left se right chalo. Har lamp par pehle yahan rukne wale marks lagao, phir lamp padho. Ye theek running prefix sum wala difference array hai. Kyunki hume sirf ye chahiye ki count odd hai ya even, marks aur running value dono **mod 2** rakhe ja sakte hain, aur "1 jodo mod 2" ka matlab "1 se XOR" hai.

0-based terms me (lamp `i + 1` hai `s[i]`), size `n + 1` ke array `stop` ke saath:

```
cur = 0, presses = 0
for i = 0 .. n - 1:
    cur ^= stop[i]              // presses that stopped covering before lamp i + 1
    now = s[i] ^ cur            // the lamp as it is right now
    if now == 0:
        if i + k > n: answer -1, stop
        presses += 1
        cur ^= 1                // this press covers lamp i + 1 onwards
        stop[i + k] ^= 1        // ... until just before index i + k
print presses
```

0-based terms me check `i + k > n` dekho. Block indexes `i` se `i + k - 1` cover karta hai, to wo tab fit hota hai jab `i + k - 1 ≤ n - 1`, yaani `i + k ≤ n`. Array `stop` ka size `n + 1` hai taaki `stop[i + k]` tab bhi safe ho jab block aakhri lamp par khatam ho.

Chalo Example 1, `0110000`, `k = 3` chalaate hain. Columns 0-based indexes hain.

| i | s[i] | stop[i] | stop ke baad cur | now | action | presses |
|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | press, stop[3] ^= 1, cur = 1 | 1 |
| 1 | 1 | 0 | 1 | 0 | press, stop[4] ^= 1, cur = 0 | 2 |
| 2 | 1 | 0 | 0 | 1 | kuch nahi | 2 |
| 3 | 0 | 1 | 1 | 1 | kuch nahi | 2 |
| 4 | 0 | 1 | 0 | 0 | press, stop[7] ^= 1, cur = 1 | 3 |
| 5 | 0 | 0 | 1 | 1 | kuch nahi | 3 |
| 6 | 0 | 0 | 1 | 1 | kuch nahi | 3 |

Index 2 dekho. Use 2 presses cover karte hain, index 0 aur index 1 wale, to `cur` hai `1 ^ 1 = 0`: do baar flip matlab flip nahi. Lamp on se shuru hua tha, aur abhi bhi on hai. Index 3 par pehla press rukta hai (`stop[3] = 1`), to `cur` 1 ban jaata hai: use sirf doosra press cover karta hai, aur off lamp on dikhta hai. `now` ki saari 7 values us table se milti hain jo humne "Samasya samjho" me haath se banayi thi.

Ab Example 2, `0100`, `k = 3`:

- `i = 0`: `now = 0`. `0 + 3 ≤ 4`, to press: `cur = 1`, `stop[3] = 1`, presses = 1.
- `i = 1`: `now = 1 ^ 1 = 0`. `1 + 3 ≤ 4`, to press: `cur = 0`, `stop[4] = 1`, presses = 2.
- `i = 2`: `now = 0 ^ 0 = 0`. `2 + 3 = 5 > 4`: block fit nahi hota. Jawab -1.

Aur Example 4, `01010`, `k = 3`, jisme 1 lamp par 2 presses hain:

- `i = 0`: off, press. `cur = 1`, `stop[3] = 1`, presses = 1.
- `i = 1`: `1 ^ 1 = 0`, press. `cur = 0`, `stop[4] = 1`, presses = 2.
- `i = 2`: `0 ^ 0 = 0`, press (`2 + 3 = 5 ≤ 5`). `cur = 1`, `stop[5] = 1`, presses = 3.
- `i = 3`: `cur ^= stop[3]` 0 deta hai. `now = 1`. Koi press nahi.
- `i = 4`: `cur ^= stop[4]` 1 deta hai. `now = 0 ^ 1 = 1`. Koi press nahi.

Jawab 3 hai. `i = 2` par 2 presses abhi bhi active hain, to count 2 hota. Count ke saath `0 ^ 2` 2 hai, jo 0 nahi hai, aur laaparwah program maan leta hai ki lamp on hai aur press chhod deta hai. Parity lene par `cur` 0 hai, aur lamp sahi tarah off hai.

> **Note:** Jab bhi running value ka matlab "flip hua ya nahi" ho, use parity ki tarah rakho: press jodne ke liye 1 se XOR karo, ya use karne se pehle count ka `% 2` lo. Lamp ke liye count 2 aur 0 ek hi hain. Dono ko milana is problem ka sabse aam bug hai.

**C++.**

```cpp
vector<int> stop(n + 1, 0);
int cur = 0;
long long presses = 0;
for (int i = 0; i < n; i++) {
    cur ^= stop[i];
    int now = (s[i] - '0') ^ cur;
    if (now == 0) {
        if (i + k > n) { presses = -1; break; }
        presses++;
        cur ^= 1;
        stop[i + k] ^= 1;
    }
}
```

`s[i] - '0'` character ko 0 ya 1 me badalta hai. Array `stop` me `n + 1` cells hain; aakhri lamp par khatam hone wala block `stop[n]` me likhta hai, jise koi nahi padhta, par wo hona chahiye.

**Java.**

```java
int[] stop = new int[n + 1];
int cur = 0;
long presses = 0;
for (int i = 0; i < n; i++) {
    cur ^= stop[i];
    int now = (s.charAt(i) - '0') ^ cur;
    if (now == 0) {
        if (i + k > n) { presses = -1; break; }
        presses++;
        cur ^= 1;
        stop[i + k] ^= 1;
    }
}
```

`new int[n + 1]` zeros se bhara shuru hota hai, to jab tak hum mark na karein, koi press kahin nahi rukta. Row `in.next()` se 1 token ki tarah padhi jaati hai, kyunki usme spaces nahi hain.

**Ye sahi kyun hai?** Index `i` par `cur` ab tak ke presses ke saare marks ka XOR hai, index `i` tak lagaya hua. Index `p` par kiya press `p` par 1 aur `p + k` par 1 jodta hai, to wo `cur` me 1 theek `p ≤ i < p + k` ke liye deta hai, yaani un indexes ke liye jinhe wo cover karta hai. To `cur` lamp `i + 1` ko cover karne wale presses ki parity hai, aur `s[i] ^ cur` uski sachchi state hai. Greedy choice forced hai, jaise observations me dikhaya, to ginti akele possible plan ka size hai, jo sabse kam hai.

**Jawab unique kyun hona chahiye?** Maan lo blocks ke 2 alag sets dono har lamp on kar dete hain. Sabse left wala block lo jo ek set me hai aur doosre me nahi. Uska pehla lamp dono sets me same blocks se cover hota hai, is ek ko chhod kar, to wo lamp ek plan me on aur doosre me off khatam hota hai. Ye ho nahi sakta, to dono sets barabar hain. Ye walk wali hi daleel hai, ek baar aur kahi gayi.

**Complexity ke dabbe.** Brute force O(n · k) hai. Behtar kya ho sakta hai? Sorting laagu nahi hoti: lamps ko apne order me rehna hai. Sliding window lubhaata hai, kyunki press `k` ki window hai, par window fixed blocks ke baare me sawaalon ka jawab deti hai, is baare me nahi ki kaunse blocks chunein. Difference array order me point reads ke saath bahut se range updates ka tool hai, aur yahan hum order me padhte hain. O(n) matlab har lamp par O(1) kaam, jo walk karti hai. O(n) se behtar nahi ho sakta, kyunki har lamp padhna hi hai.

## Code likho

Logic 10 lines me aa jaata hai, to risk details me hain. Pehle sanity checks:

- Kya row string ki tarah padhi gayi hai, numbers ki tarah nahi?
- Kya `stop` ka size `n + 1` hai?
- Kya `cur ^= stop[i]` lamp padhne se **pehle** hota hai?
- Kya lamp ki state `s[i] ^ cur` hai, jahan `cur` parity (0 ya 1) hai, kabhi count nahi?
- Kya fit check `i + k > n` (0-based) hai, aur press ginne se **pehle** check hota hai?
- Kya press abhi `cur` bhi flip karta hai aur baad ke liye `stop[i + k]` bhi mark karta hai?
- Kya program -1 print karke turant rukta hai jaise hi ek lamp theek nahi ho sakta?

**Input size ke baare me.** Row me `5 · 10^5` tak characters hain, lagbhag 500 KB. C++ me `ios::sync_with_stdio(false)` ke baad `cin >> s` se use `std::string` me padho. Java me `In` class se 1 token ki tarah padho; 500 KB ki `BufferedReader` line koi dikkat nahi. Python me poora input `sys.stdin.buffer.read().split()` se padho aur teesra token decode karo.

**Brute force se test karo.** Ek chhota script jo `n` 10 tak aur har `k` ke saath random rows banata hai, brute force aur fast solution chalata hai, aur pehle farak par rukta hai, bharosa paane ka sasta tareeka hai. Wo parity bug un rows par kuch hi koshishon me pakad leta hai jahan blocks overlap karte hain, aur "end ke bahar press" bug lagbhag har us row par jo -1 deni chahiye.

[[code-tabs]]

C++ aur Java code step by step milte hain: `n`, `k` aur row padho, `cur` aur `stop` rakho, har lamp tay karo, phir print karo. C version `stop` ko `char` array rakhta hai, kyunki har cell 0 ya 1 hai. JavaScript isi wajah se `Uint8Array` use karta hai aur har lamp `charCodeAt(i) - 48` se padhta hai, jahan 48 character `0` ka code hai.

## Jaancho aur seekho

Chalo code Sample 1 par chalaate hain. Hum har lamp dekhte hain jab walk us tak pahunchti hai: wo shuru me kya tha, abhi bhi active presses use kaise badalte hain, aur kya hume press karna hai.

[[visual:lamp-panel-dry-run]]

Presses lamps 1, 2 aur 5 se shuru hote hain, aur code 3 print karta hai.

**Time complexity:** O(n). Har lamp ko `stop` ke saath 1 XOR, `cur` ke saath 1 XOR, aur zyada se zyada 1 press milta hai, sab O(1). `n = 5 · 10^5` ke liye ye kuch million simple steps hain, brute force ke `6 · 10^10` tak flips ke saamne.

**Space complexity:** Row aur `stop` array ke liye O(n). Marks ko row ki ek doosri copy me likhna mumkin hai, par alag array zyada saaf hai.

Dilchasp observations:

- **Forced moves greedy ko exact banate hain.** Sabse left wale off lamp ke liye sirf 1 block bacha hai jo use theek kar sake. Jab har step forced ho, to greedy jawab hi akela jawab hai.
- **Flips commute aur cancel karte hain.** Presses ka order matter nahi karta, aur 1 block par 2 presses cancel hote hain. Ye 2 facts sequences par search ko set ki choice me badal dete hain.
- **Difference array mod 2 me kaam karta hai.** Jo start aur stop marks pichhle chapter me range me 1 jodte the, wo yahan `+` ki jagah `^` ke saath range flip karte hain.
- **Impossible sirf end me dikhta hai.** Jab walk lamp `n - k + 1` paar kar leti hai, aur presses allowed nahi, aur uske baad koi bhi off lamp matlab -1.
- **Jawab ko kabhi 64 bits nahi chahiye.** Wo zyada se zyada `n - k + 1` hai.

Humne kaise test kiya:

- Brute force ne, lamps sach me flip karke, har chhota test check kiya.
- Jo rows sirf bilkul aakhri lamp par impossible hain, wo un programs ko pakadti hain jo end ke bahar press ginte hain.
- Jin rows me 2 ya zyada presses ek lamp ko ek saath cover karte hain, wo parity ki jagah count rakhne ko pakadti hain.
- Ek doosre ke bagal me bahut se presses wali rows us press ko pakadti hain jo 1 lamp der se rukta hai.
- `k = 1` (har off lamp par ek press), `k = n` (sirf poori row) aur `k = 2` `k` ke 2 kinaare check karte hain.
- 5 · 10^5 lamps, `k` 2 · 10^5 se 3.3 · 10^5 tak aur 2.5 · 10^5 tak presses O(n · k) brute force ko pakadte hain.
- `k = 1` ke saath 5 · 10^5 off lamps ki row sabse bada jawab deti hai, 500000.

Aam galtiyan:

- Press ko "in lamps ko on karo" samajhna, ya off lamps ke groups ginna.
- Row me fit na hone wala press ginna, -1 print karne ki jagah.
- Active presses ki parity ki jagah count ke saath `s[i] ^ count` test karna.
- Stop ko `i + k + 1` (ya `i + k - 1`) par mark karna, to har press galat ginti ke lamps cover karta hai.
- Lamp padhne se pehle `cur ^= stop[i]` bhool jaana, to khatam hua press lamps flip karta rehta hai.
- Left-end wale check ke saath right end se walk shuru karna, ya `i + k > n` me 0-based aur 1-based indexes milana.

Is chapter ke related problems: `stretch-peak-in-band-count` (ek aur one-pass walk jahan statement tool chhupata hai), `product-without-own-mod` (left se running value ko right wali ke saath jodna), aur `farthest-cheaper-earlier-day` (ek walk jo prefix ka summary rakhti hai).

Interview follow-ups:

- **Agar goal saare lamps off karna ho?** Test ulta karo: jab lamp on ho tab press karo. Ya pehle har character flip karo aur wahi problem hal karo.
- **Agar press flip ki jagah 0 se `m - 1` values wale dial me 1 jodta ho?** Wahi walk kaam karti hai: index `i` par dial ko wahan se shuru hone wale block ke `(m - value) % m` presses chahiye. Presses ka running total mod `m` usi difference array se rakho.
- **Agar row ek circle ho?** Tab blocks wrap ho sakte hain, aur pehla lamp ab sirf 1 block se cover nahi hota. Kuch starting blocks ke liye dono choices try karo, ya problem ko mod 2 equations ke system ki tarah set karo.
- **Agar tumhe batana ho ki kaunse blocks press karne hain?** Jab bhi walk press kare, `i + 1` record karo. Set unique hai, to un blocks ka koi bhi order valid jawab hai.
- **Agar har block ki ek keemat ho, aur tumhe sabse sasta plan chahiye?** Kaam karne wala blocks ka set unique hai, to chunne ko kuch nahi: walk jo blocks press karti hai unki keemat jod do. Uniqueness optimisation ko calculation me badal deti hai.

**Revision card:** left se chalo; `cur ^= stop[i]`; lamp ki state `s[i] ^ cur` hai; agar off hai, to press: `i + k ≤ n` (0-based) chahiye warna jawab -1, phir `cur ^= 1`, `stop[i + k] ^= 1`, gin lo. O(n). Parity, count nahi.

**Jab walk ke har step par sirf 1 move bacha ho, to greedy jawab hi akela jawab hai; jab wo move poori range badalta hai, to range likhne ki jagah mark karo ki wo kahan shuru hota hai aur kahan rukta hai.**
