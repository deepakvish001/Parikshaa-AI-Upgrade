## Samasya

**`n` chapters diye hain jinme `p[1..n]` pages hain, aur `k ≤ n` volunteers. Chapters ko order me `k` non-empty blocks me kaato, har block lagaatar chapters ka, taaki sabse bada block total (sabse bada load) jitna chhota ho sake utna ho. Wo sabse chhota sabse bada load print karo, aur har volunteer ka pehla chapter. Tie par volunteer 1 jitne ho sake utne chapters padhta hai, phir volunteer 2, aur aise hi.**

```
Input:
6 3
4 2 6 3 5 1

Output:
9
1 3 5
```

9 pages ki limit ke saath loads `4 + 2 = 6`, `6 + 3 = 9` aur `5 + 1 = 6` hain, to sabse bada 9 hai. Koi split isse behtar nahi karta: 8 ki limit ke saath chapters ko 4 volunteers chahiye (`4 + 2`, `6`, `3 + 5`, `1`). Volunteer 1 chapter 3 bhi nahi le sakta (`6 + 6 = 12`), to volunteers chapters 1, 3 aur 5 par shuru karte hain.

## Samasya samjho

Turant code par mat koodo. Is problem ke 2 hisse hain, aur unhe alag alag dekhna madad karta hai:

1. **Ek number:** sabse bade load ki sabse chhoti mumkin value.
2. **Ek split:** har volunteer kahan se shuru karta hai, tie ke niyam se chuna hua.

Pehla hissa classic "minimise the maximum" hai. Doosra hissa wahan hai jahan se zyaadatar galat jawab aate hain, to hum use dhyaan se sambhaalenge.

Split dikhta kaisa hai? Chapters order me rehte hain, aur har volunteer lagaatar chapters ka ek run padhta hai. To split bas chapters ki line me `k - 1` cut points hai. Volunteer 1 hamesha chapter 1 par shuru karta hai. Volunteer `j` volunteer `j - 1` ke khatam hote hi shuru karta hai. Har volunteer kam se kam 1 chapter padhta hai, to theek `k` blocks hain, koi khaali nahi.

Ab tie ke niyam ko ek example se pakka karte hain. Neeche ka Example 2 lo: chapters `1 1 1 1 10` aur `k = 4`. Jawab 10 hai (aakhri chapter akele me 10 pages hai). Kai splits 10 tak pahunchte hain:

- `1 1 / 1 / 1 / 10`: volunteers 1, 3, 4, 5 par shuru karte hain.
- `1 / 1 1 / 1 / 10`: starts 1, 2, 4, 5.
- `1 / 1 / 1 1 / 10`: starts 1, 2, 3, 5.

Niyam kehta hai ki volunteer 1 jitne ho sake utne chapters padhe. Pehle split me volunteer 1 2 chapters padhta hai, baakiyon me sirf 1. Kya volunteer 1 3 padh sakta hai? Tab 3 volunteers ke liye 2 chapters bachte, na-mumkin. To pehla split print karna hai: `1 3 4 5`.

Wo details jo output tay karti hain:

- **Har volunteer kam se kam 1 chapter padhta hai.** `k ≤ n` ke saath ye hamesha mumkin hai.
- **Chapter kabhi toota nahi jaata,** to jawab kam se kam `max(p)` hai.
- **Jawab zyada se zyada `sum(p)` hai,** aur `k = 1` par wo `sum(p)` ke barabar hai.
- **Doosri line me theek `k` numbers hain,** 1 se shuru, strictly badhte hue.

Solution ka dhaancha, use jaanne se pehle:

```
binary search the smallest limit x that needs at most k volunteers -> build the split for that x with the tie rule -> print both
```

### Input ke baare me sawaal

- Kitne chapters? **1 se 10^5 tak.**
- Kitne volunteers? **1 se `n` tak.**
- Ek chapter kitna lamba? **1 se 10^9 pages tak.**
- Ek load kitna bada ho sakta hai? **`10^5 · 10^9 = 10^14` tak.** Ye 32-bit `int` (lagbhag 2.1 · 10^9) se bahut bahar hai. Har sum, `lo`, `hi` aur `mid` 64-bit hona chahiye: C++ me `long long`, Java me `long`. Example 3 bhi, 1 block me 10^9 ke sirf 2 chapters ke saath, `int` ki limit paar kar jaata hai.

### Output ke baare me sawaal

- Kya jawab hamesha hai? **Haan,** kyunki `k ≤ n`.
- Kya split unique hai? **Haan,** tie ka niyam theek 1 chunta hai.
- Output kitna lamba hai? **Line 2 par 10^5 numbers tak.** Line ko buffer me banao aur ek baar me print karo.

Ab hum task jaante hain. Chalo solution dhoondhte hain.

## Hal tak pahuncho

Pehle kuch cases haath se nikaalte hain.

**Example 1:** `n = 6, k = 3`, pages `4 2 6 3 5 1` → `9`, starts `1 3 5`.

**Kyun ye example?** Jawab, 9, `max(p) = 6` aur `sum(p) = 21` ke theek beech me hai, aur limit 8 sirf 1 volunteer se fail hoti hai. Ye itna chhota hai ki har split haath se aazmaya ja sake.

**Example 2:** `n = 5, k = 4`, pages `1 1 1 1 10` → `10`, starts `1 3 4 5`.

**Kyun ye example?** Jawab `max(p)` hai, 1 lambe chapter se tay hua. Limit 10 ke liye sirf 2 blocks chahiye, par 4 volunteers me se har ek ko kuch padhna hai. Yahin laaparwaah split sirf 2 starts print karta hai.

**Example 3:** `n = 3, k = 2`, pages `10^9 10^9 10^9` → `2000000000`, starts `1 3`.

**Kyun ye example?** Jawab `int` me fit nahi hota. Koi bhi 32-bit sum ise galat kar deta hai.

Example 1 ko haath se aazmaate hain. 5 gaps me 2 cuts rakhne ke sirf 10 tareeke hain. Yahan kuch hain, unke sabse bade load ke saath:

| split | loads | largest |
|---|---|---|
| `4 / 2 / 6 3 5 1` | 4, 2, 15 | 15 |
| `4 2 / 6 / 3 5 1` | 6, 6, 9 | 9 |
| `4 2 / 6 3 / 5 1` | 6, 9, 6 | 9 |
| `4 2 6 / 3 / 5 1` | 12, 3, 6 | 12 |
| `4 / 2 6 / 3 5 1` | 4, 8, 9 | 9 |
| `4 2 / 6 3 5 / 1` | 6, 14, 1 | 14 |

Sabse accha sabse bada load 9 hai, aur 3 splits us tak pahunchte hain. Unme se 2 me volunteer 1 2 chapters padhta hai aur teesre me 1. `4 2 / 6 / 3 5 1` aur `4 2 / 6 3 / 5 1` me se, doosre me volunteer 2 zyada padhta hai. To jawab starts `1 3 5` hai.

Har split aazmaana 6 chapters ke liye chalta hai, par splits ki ginti "n - 1 choose k - 1" hai, jo phat jaati hai. Hume behtar idea chahiye.

Observations:

- **Jawab `max(p)` aur `sum(p)` ke beech hai.**
- **Fixed limit `x` ke liye sabse kam volunteers ginna aasaan hai:** chapters order me baanto jab tak wo fit hon.
- **`x` badhne par wo ginti kabhi nahi badhti.**
- **Tie ka niyam split ke baare me hai, number ke baare me nahi.** Hum pehle number dhoondh sakte hain, phir split bana sakte hain.

### Brute force

Pehla idea jo chhote inputs par kaafi tez hai: neeche se har limit aazmao.

```
x = max(p)
while fewest_volunteers(x) > k:
    x = x + 1
answer = x
```

`fewest_volunteers(x)` chapters par 1 pass hai. Kya loop sahi hai? Haan: ye pehli aisi limit par rukta hai jise zyada se zyada `k` volunteers chahiye (neeche dekhenge ki "zyada se zyada `k`" sahi test kyun hai). Par ye kitni limits aazmata hai? Jawab minus `max(p)`. 9999 pages tak ke 10^5 chapters aur `k = 2` wale test me jawab total ka lagbhag aadha hai, kareeb 2.5 · 10^8, jabki `max(p)` 10^4 se neeche hai. To lagbhag 2.5 · 10^8 passes, har ek 10^5 tak chapters ka: kareeb 10^13 steps. 10^9 steps per second par bhi ye ghante hain. Hamare tests me theek yahi case hai, aur is loop ka C++ version 1 second ki limit se kaafi upar chalta hai.

Hamara `brute.py` aur bhi seedha hai: wo `k - 1` cuts rakhne ka har tareeka aazmata hai, aur tie ka niyam seedhe lagata hai. Wo sirf chhote tests ke liye hai, par wo dono, number aur split, check karta hai, aur tez solution se koi logic share nahi karta.

### Optimal

Optimisation ko **decision question** me badlo: **"Agar koi `x` pages se zyada na padhe, to kya `k` volunteers saare chapters cover kar sakte hain?"**

`x` ki 1 value ke liye iska jawab kaise dein? Pehle wo **sabse kam** volunteers dhoondho jo `x` ki limit ko chahiye. Volunteer 1 ko order me chapters do jab tak load `x` ke andar rahe. Jab agla chapter fit na ho, volunteer 2 usi se shuru karta hai, aur aise hi:

```
blocks = 1, cur = 0
for each chapter v:
    if cur + v > x: blocks = blocks + 1, cur = v
    else:           cur = cur + v
```

Ye greedy sabse kam blocks deta hai, usi wajah se jo `tempo-capacity-in-d-days` me thi: jitne chapters fit hon utne lena kabhi baad wale volunteer ko bura nahi chhodta. Har block ke baad greedy line me kam se kam utna aage pahunch chuka hai jitna same limit ke saath kaatne ka koi aur tareeka.

**"Zyada se zyada `k`" sahi test kyun hai, jab har volunteer ko padhna hai?** Maan lo greedy ko `m ≤ k` blocks chahiye. Har chapter me zyada se zyada `max(p) ≤ x` pages hain, to akela chapter hamesha ek valid block hai. 2 ya zyada chapters wala koi block lo aur uska aakhri chapter naye block ki tarah kaat do: dono hisse ab bhi `x` ke andar hain, aur ginti 1 badhti hai. Theek `k` blocks hone tak dohraao. Ye kabhi khatam nahi hota, kyunki `k ≤ n` aur hum 1 chapter wale `n` blocks par ruk jaate hain. To "sabse kam blocks zyada se zyada `k` hain" ka matlab hai "`x` ke andar theek `k` non-empty blocks ka split maujood hai". Aur agar sabse kam `k` se zyada hain, to `k` blocks ka koi split hai hi nahi.

**Ye monotone kyun hai?** Agar limit `x` kaam karti hai, to `x + 1` bhi karti hai: jo block `x` pages ke andar tha wo `x + 1` pages ke andar bhi hai, to wahi split ab bhi valid hai. Seedhe shabdon me: **agar readers sakht limit me sambhaal lete hain, to dheeli limit me bhi sambhaal lete hain.** Aur agar `x` fail hoti hai, to har chhoti limit fail hoti hai. To jab `x` `max(p)` se `sum(p)` tak badhta hai, jawab `false, ..., false, true, ..., true` hain. Hume **first true** chahiye.

**`lo` aur `hi` chunna.** `lo = max(p)`: chhoti limit sabse lamba chapter nahi rakh sakti, aur `max(p)` khud jawab ho sakta hai (Example 2). Wahan se shuru karna greedy ginti ko bhi imaandaar rakhta hai, kyunki wo maanti hai ki har akela chapter fit hota hai. `hi = sum(p)`: sab kuch padhne wala 1 volunteer iske andar hai, to ye pakka kaam karta hai, aur `k = 1` par yahi jawab hai. `ans` `hi` se shuru hota hai.

Chapter ke template ke saath:

```
lo = max(p), hi = sum(p), ans = sum(p)
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if blocks(mid) <= k:     // mid works: remember it, try a stricter limit
        ans = mid
        hi = mid - 1
    else:                    // mid is too strict: the answer is bigger
        lo = mid + 1
```

Example 1 chalate hain, `lo = 6, hi = 21`:

- `mid = 6 + (21 - 6) / 2 = 13`. Blocks `4 2 6`, `3 5 1`: 2 ≤ 3. Kaam karti hai: `ans = 13`, `hi = 12`.
- `mid = 6 + (12 - 6) / 2 = 9`. Blocks `4 2`, `6 3`, `5 1`: 3 ≤ 3. Kaam karti hai: `ans = 9`, `hi = 8`.
- `mid = 6 + (8 - 6) / 2 = 7`. Blocks `4 2`, `6`, `3`, `5 1`: 4 > 3. Bahut sakht: `lo = 8`.
- `mid = 8`. Blocks `4 2`, `6`, `3 5`, `1`: 4 > 3. Bahut sakht: `lo = 9`.
- `lo = 9 > hi = 8`: ruko. `ans = 9`.

**Jaldi rukna.** Check me hum `blocks` ke `k` paar karte hi lauta sakte hain: jawab "bahut sakht" pehle se pata hai. Ye speed ke liye maayne rakhta hai jab `k` chhota ho aur `x` bahut chhota: check haar maanne se pehle sirf kuch chapters padhta hai.

**Split banana.** Ab hum `X = ans` jaante hain. Har volunteer ko `X` pages ke andar ek block dena hai, theek `k` non-empty blocks, jisme volunteer 1 jitne ho sake utne chapters padhe, phir volunteer 2, aur aise hi.

Natural plan: volunteer `j` chapters leta hai jab tak wo fit hon. Par akela ye check ka seedha greedy hai, aur Example 2 par ye volunteer 1 ko `1 1 1 1` aur volunteer 2 ko `10` deta hai, aur phir volunteers 3 aur 4 ke liye kuch nahi bachta. To hum 1 aur shart jodte hain. Volunteer `j` (0 se gin kar) agla chapter tabhi leta hai jab, use lene ke baad, **bache chapters aane wale volunteers jitne ho**, `k - 1 - j`:

```
pos = 0
for j = 0 to k - 1:
    start = pos, cur = 0
    while pos < n and cur + p[pos] <= X and n - (pos + 1) >= k - 1 - j:
        cur = cur + p[pos], pos = pos + 1
    starts[j] = start + 1
```

Ise Example 2 par chalate hain, `X = 10`, chapters `1 1 1 1 10`, `k = 4`:

- Volunteer 1 (`j = 0`): chapter 1 leta hai (4 bache ≥ 3), chapter 2 (3 bache ≥ 3). Chapter 3 se 2 < 3 bachte: ruko. Start 1.
- Volunteer 2 (`j = 1`): chapter 3 leta hai (2 bache ≥ 2). Chapter 4 se 1 < 2 bachta: ruko. Start 3.
- Volunteer 3 (`j = 2`): chapter 4 leta hai (1 bacha ≥ 1). Chapter 5 se 0 < 1 bachte: ruko. Start 4.
- Volunteer 4 (`j = 3`): chapter 5 leta hai (0 bache ≥ 0, aur 10 ≤ 10). Start 5.

Hum `1 3 4 5` print karte hain, wahi split jo humne haath se dhoondha.

Example 3 par, `X = 2000000000`: volunteer 1 chapters 1 aur 2 leta hai (2 · 10^9 pages, aur volunteer 2 ke liye 1 chapter ab bhi bacha hai); chapter 3 waise bhi fit nahi hota. Volunteer 2 chapter 3 leta hai. Starts `1 3`. Yahan extra shart kabhi kisi ko nahi rokti; limit rokti hai. Example 2 me ulta tha: limit ne kabhi kisi ko nahi roka, shart ne roka. Ek sahi split ko dono rokne wali cheezon ki zaroorat hai.

**Ye split hamesha kaam kyun karta hai, aur ye wahi kyun hai jo tie ka niyam chahta hai?** 2 facts ye kaam karte hain.

- **Fact 1: line ka bacha hissa `X` ke andar theek `r` blocks me tabhi kaata ja sakta hai jab uske sabse kam blocks zyada se zyada `r` hon aur usme kam se kam `r` chapters hon.** Ye wahi "akele chapters kaat do" wala tark hai jo upar tha.
- **Fact 2: line ke bache hisse ke sabse kam blocks, wo hissa chhota hone par, kabhi nahi badhte.** Aage se chapters hatane se zyada volunteers nahi chahiye ho sakte.

Ab volunteer `j` ko dekho. Uske shuru karne se pehle hum jaante hain (induction se) ki bacha hissa theek `k - j` blocks me kaata ja sakta hai. Volunteer `j` **sabse aakhri** end par rukta hai jahan uska load `X` ke andar ho aur kaafi chapters bachein. Us aakhri end par bache hisse me kaafi chapters hain (humne check kiya), aur uske sabse kam blocks kisi bhi pehle end se zyada nahi hain (Fact 2), to wo zyada se zyada `k - j - 1` hain kyunki koi valid split maujood tha. Fact 1 se, bacha hissa ab bhi theek `k - j - 1` blocks me kaata ja sakta hai. To construction kabhi atakta nahi, aakhri volunteer `X` ke andar jo bacha hai sab le leta hai, aur har volunteer kam se kam 1 chapter padhta hai. Aur kyunki har volunteer, order me, sabse zyada wo chapters leta hai jo baaki ka valid split abhi bhi allow karein, koi aur valid split kisi pehle volunteer ko baad wale ko tode bina zyada chapters nahi de sakta: yahi theek tie ka niyam hai.

Volunteer `j` ko hamesha kam se kam 1 chapter kyun milta hai? Jab wo shuru karta hai, kam se kam `k - j` chapters bache hain (pichhle volunteer ne ye pakka kiya). Pehla chapter lene se kam se kam `k - j - 1` bachte hain, jo theek wahi hai jo shart maangti hai, aur chapter fit hota hai kyunki `X ≥ max(p)`.

Ab lalchaane wale galat mod.

Pehla seedha greedy split hai, jo humne abhi dekha. Ye natural lagta hai, "check pehle se chapters baant-ta hai, bas wahi print karo". Example 1 par ye sahi jawab bhi print karta hai, `1 3 5`, kyunki wahan greedy ko theek 3 blocks chahiye. **Par ye galat jawab deta hai!** Example 2 par ye `10` aur `1 5` print karta hai: 4 ki jagah 2 starts. Seekh: **check "kya ye mumkin hai?" ka jawab deta hai, output "sabse accha dikhao" maangta hai.** Inhe alag code chahiye ho sakta hai.

Doosra galat mod 32-bit sums hai. Java me `sum(p)` ke liye `int total` sabse pehle toot-ta hai: 10^9 ke 3 chapters hi use ghuma kar negative bana dete hain, `hi` `lo` se chhota ho jaata hai, aur loop kabhi nahi chalta. Har value jo jode hue pages rakhti hai 64-bit honi chahiye, `lo`, `hi`, `mid`, `ans` aur chalta hua `cur` bhi.

Teesra galat mod `lo = 1` hai. Usi greedy check ke saath, `k = 2` par `1 1 1 1 10` par 4 ki limit "kaam karti hai": blocks `1 1 1 1` aur phir `10` hain, jise line `cur = v` limit se upar hone par bhi ek block me rakh deti hai. Search 10 se kaafi neeche khatam hota hai. `max(p)` se shuru karo, ya check ko fail karo jab koi akela chapter limit se upar ho.

Chautha galat mod brute force wala dheema linear scan hai: sahi, aur chhote tests par theek, par bade tests par time limit exceeded.

> **Note:** "Minimise the maximum" problems ke numbers aksar binary search se milte hain, par output aur bhi maang sakta hai: ek split, ek schedule, ek assignment. Pehle number dhoondho, phir object ko ek doosre greedy se banao jo output ke niyam maane. Yahan us doosre greedy ko 1 extra shart chahiye thi: aane wale volunteers ke liye kaafi chapters chhodo.

**C++: search aur split.**

```cpp
int blocksAt(const vector<long long>& p, long long x, int k) {
    int blocks = 1;
    long long cur = 0;
    for (long long v : p) {
        if (cur + v > x) {
            blocks++;
            if (blocks > k) return blocks;
            cur = v;
        } else {
            cur += v;
        }
    }
    return blocks;
}

long long lo = longest, hi = total;
long long ans = hi;
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    if (blocksAt(p, mid, k) <= k) {
        ans = mid;
        hi = mid - 1;
    } else {
        lo = mid + 1;
    }
}
vector<int> starts;
int pos = 0;
for (int j = 0; j < k; j++) {
    int start = pos;
    long long cur = 0;
    while (pos < n && cur + p[pos] <= ans && n - (pos + 1) >= k - 1 - j) {
        cur += p[pos];
        pos++;
    }
    starts.push_back(start + 1);
}
```

**Java: wahi `long` ke saath.**

```java
static int blocksAt(long[] p, long x, int k) {
    int blocks = 1;
    long cur = 0;
    for (long v : p) {
        if (cur + v > x) {
            blocks++;
            if (blocks > k) return blocks;
            cur = v;
        } else {
            cur += v;
        }
    }
    return blocks;
}

long lo = longest, hi = total;
long ans = hi;
while (lo <= hi) {
    long mid = lo + (hi - lo) / 2;
    if (blocksAt(p, mid, k) <= k) {
        ans = mid;
        hi = mid - 1;
    } else {
        lo = mid + 1;
    }
}
int[] starts = new int[k];
int pos = 0;
for (int j = 0; j < k; j++) {
    int start = pos;
    long cur = 0;
    while (pos < n && cur + p[pos] <= ans && n - (pos + 1) >= k - 1 - j) {
        cur += p[pos];
        pos++;
    }
    starts[j] = start + 1;
}
```

`longest` aur `total` padhte samay milte hain. `mid = lo + (hi - lo) / 2` safe hai: `hi` zyada se zyada 10^14 hai, aur `lo + hi` bhi 64 bits me fit ho jaata, par template ki aadat ki koi keemat nahi. Ginti `blocks` `int` rehti hai, kyunki wo kabhi `k + 1` paar nahi karti.

## Code likho

Pehle sanity checks:

- Kya `total`, `lo`, `hi`, `mid`, `ans` aur har chalta `cur` 64-bit hain?
- Kya check `blocks = 1` se shuru hota hai, `cur + v > x` par naya block kholta hai, aur `blocks > k` hote hi rukta hai?
- Kya range `lo = max(p)`, `hi = sum(p)` hai, `ans = hi` ke saath?
- Kya search first-true template hai: "kaam karti hai" par `ans = mid; hi = mid - 1`, warna `lo = mid + 1`?
- Kya split saari 3 shartein check karta hai: bache chapters, `cur + p[pos] <= ans`, aur `n - (pos + 1) >= k - 1 - j`?
- Kya line 2 me theek `k` numbers hain, 1-based, 1 baar me print hue?

[[code-tabs]]

Saare 5 programs greedy, jaldi rukne wali 64-bit block ginti ke saath sabse chhoti limit ke liye binary search karte hain, phir split volunteer dar volunteer banate hain, aane wale har volunteer ke liye kam se kam 1 chapter chhod kar. JavaScript numbers 2^53 tak exact hain, lagbhag 9 · 10^15, to 10^14 ke sums `BigInt` ke bina safe hain. Java `In` reader se padhta hai aur output `StringBuilder` me banata hai; C++ ek `string` banata hai.

## Jaancho aur seekho

Code ko Example 1 par chalaate hain: pehle search, phir split.

[[visual:chapter-split-dry-run]]

Limits 13 aur 9 kaam karti hain, 7 aur 8 nahi, to jawab 9 hai. Phir volunteer 1 chapters 1 aur 2 padhta hai (6 pages), volunteer 2 chapters 3 aur 4 (9 pages), aur volunteer 3 chapters 5 aur 6 (6 pages).

**Time complexity:** O(n · log(sum(p))). Search **log(range) × 1 check ki keemat** hai: range `sum(p) - max(p)` 10^14 se neeche hai, to zyada se zyada 47 checks, har ek `n ≤ 10^5` chapters par 1 pass, lagbhag 4.7 · 10^6 steps. Split 1 aur pass hai, O(n). Iske muqaable limits ka linear scan hamare sabse bade tests par kareeb 10^13 steps leta hai.

**Space complexity:** pages aur starts ke liye O(n).

Dilchasp observations:

- **`k ≤ n` hone par "zyada se zyada `k`" kaafi hai.** Kam blocks wala split hamesha aur kaata ja sakta hai, kyunki har akela chapter fit hota hai.
- **Check aur output ko alag greedies chahiye.** Check jo fit ho sab leta hai; split aane wale volunteers ke liye jagah bhi chhodta hai.
- **Dono bounds jawab ho sakte hain.** Bahut volunteers hone par `max(p)` (Example 2), `k = 1` par `sum(p)`.
- **Ek tight `lo` bhi hai.** `ceil(sum(p) / k)` bhi ek lower bound hai: kisi ko kam se kam average padhna hi hai. `lo = max(max(p), ceil(sum(p) / k))` kuch checks bachata hai, par `max(p)` pehle se tez hai.
- **Yahan jaldi rukna asli speed-up hai.** Jawab se kaafi neeche ki limit ke liye check kuch blocks ke baad haar maan leta hai.

Humne kaise test kiya:

- Brute force ne chhote tests par har split aazmaya aur dono lines, number aur starts, check kiye.
- Jin tests me `k` se kaafi kam blocks kaafi hain (bahut chhote chapters, `k` `n` ke paas, ya 1 bahut bada chapter), wo seedha greedy split pakadte hain.
- 10^9 ke chapters aur 10^14 ke paas ke totals wale tests 32-bit sums pakadte hain.
- Chhote chapters ke beech 1 lambe chapter wale tests `lo = 1` pakadte hain.
- `n = 10^5` aur `k = 2` wale tests, jahan jawab `max(p)` se lagbhag 2.5 · 10^8 upar hai, linear scan ka time out karwate hain.
- `k = 1` aur `k = n` wale tests range ke dono sire aur sabse lambi output line check karte hain.

Aam galtiyan:

- Check ka greedy split print karna.
- Kisi bhi sum ke liye, ya `lo`, `hi` aur `mid` ke liye `int` use karna.
- Har chapter fit hone ka check kiye bina `lo = 1` se shuru karna.
- Bhoolna ki aakhri volunteer ko bacha sab lena hai: agar split loop `pos < n` ke saath khatam ho, to limit galat thi.
- Starts 0-based print karna, ya starts ki jagah block lengths print karna.
- Loop me `endl` ya `System.out.println` se numbers ek ek karke print karna: 10^5 numbers ke liye dheema.

Is chapter ke related problems: `tempo-capacity-in-d-days` (wahi check chhote wazan ke saath aur sirf number print hota hai), `mango-eating-speed-for-guests` aur `ration-packet-size` (first-true searches jinka check upar round kiye quotients ka jod hai).

Interview follow-ups:

- **Agar tie ka niyam ulta hota: aakhri volunteer jitne ho sake utne chapters padhe?** Wahi construction line ke end se peeche ki taraf chalao.
- **Agar volunteers skip kar sakte, to koi volunteer kuch na padhe?** Tab "zyada se zyada `k`" hi theek shart hai, aur split bas seedha greedy hai, khaali volunteers ke saath bhara hua.
- **Agar ye bhi chhota karna ho ki kitne volunteers sabse bade load tak pahunchte hain?** Iske liye greedy check se zyada chahiye; chhote `n` ke liye chapters par dynamic programming kaam karta hai.
- **Kya bina binary search ke hal kar sakte ho?** Dynamic program `dp[j][i]` = pehle `i` chapters aur `j` volunteers ka sabse accha sabse bada load O(k · n^2) hai, kaafi dheema. Answer par binary search standard tool hai.
- **Agar chapters ek circle me hote, bina fixed pehle chapter ke?** Har shuruaati point aazmao, ya limit par binary search karke jump table se saari rotations check karo; ye kaafi mushkil problem hai.

**Revision card:** decision question "kya `k` volunteers sab cover kar sakte hain jisme koi `x` pages se upar na jaaye?"; 64 bits me greedy sabse kam blocks, `> k` par ruko; "zyada se zyada `k`" kaafi kyunki `k ≤ n`; monotone kyunki dheeli limit har purana block valid rakhti hai; `lo = max(p)`, `hi = sum(p)`; first true; split: lo jab tak `cur + p ≤ ans` aur bache chapters `≥` bache volunteers; O(n · log(sum p)).

**Pehle haan ya na wale sawaal se number dhoondho, phir wo object banao jiska wo vaada karta hai: jab output ek split ho, to pakka karo ki tumhara doosra greedy har intezaar karne wale ke liye jagah chhode.**
