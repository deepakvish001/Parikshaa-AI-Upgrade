## Samasya

**`n ≤ 10^5` lengths `a[1..n]` di hain, har ek `10^6` tak. Saari jodiyon `i < j` par sabse bada `gcd(a[i], a[j])` dhoondho, aur wo jodi jo us tak pahunchti hai: sabse chhota `i`, aur phir sabse chhota `j`.**

```
Input:
5
9 4 12 10 6

Output:
6 3 5
```

Ribbon 3, 12 cm ka hai aur ribbon 5, 6 cm ka. Dono ko bina waste ke 6 cm ke tukdon me kaata ja sakta hai, aur koi 2 ribbons isse lambi common tukda length share nahi karte. Isliye hum gcd 6 aur positions 3 aur 5 print karte hain.

## Samasya samjho

Turant code par mat koodo. Pehle bolte hain ki kya compare ho raha hai, aur output me kya hona chahiye.

Hum ribbons ki **jodiyan** dekhte hain. Har jodi ke liye sabse lamba common tukda 2 lengths ka **gcd** hai: sabse bada number jo dono ko divide kare. Saari jodiyon me hume sabse bada gcd chahiye. Phir hume ek jodi ka naam bhi dena hai, aur statement tay karta hai ki kaunsi.

Sabse lamba tukda gcd kyun hai? Bina waste wali tukda length `d` ko dono ribbons me poori ginti me fit hona chahiye, to `d`, `a[i]` ko divide karta hai aur `d`, `a[j]` ko divide karta hai: `d` ek common divisor hai. Aisa sabse lamba `d` greatest common divisor hai. 12 cm aur 6 cm ke common divisors 1, 2, 3 aur 6 hain, to sabse lamba tukda 6 cm hai, aur ribbons 2 aur 1 tukde dete hain. 9 cm aur 12 cm ke common divisors 1 aur 3 hain, to tukde sirf 3 cm lambe hain.

Wo details jo output tay karti hain:

- **Jodi 2 alag ribbons ki hai,** `i < j`. Unki **length same** ho sakti hai. 7 cm ke 2 ribbons `gcd(7, 7) = 7` dete hain. Akela ribbon kabhi khud se jodi nahi banata.
- **Tie: sabse chhota `i`, phir sabse chhota `j`.** `10 30 70 110 7 130` me sabse bada gcd 10 hai, aur kai jodiyan us tak pahunchti hain: `(1, 2)`, `(1, 3)`, `(2, 3)`, waghera. Hum `10 1 2` print karte hain.
- **Positions 1-based hain.** Pehla ribbon ribbon 1 hai.
- **Jawab kam se kam 1 hai,** kyunki har jodi ka gcd kam se kam 1 hai. `2 3 5 7 11` ke liye ye `1 1 2` hai.

Solution ka dhaancha, use jaanne se pehle:

```
read a -> find the largest gcd g of any pair -> find the first pair with gcd g -> print g i j
```

### Input ke baare me sawaal

- Kitne ribbons? **2 se 10^5 tak.** To `10^5 · (10^5 - 1) / 2` tak, lagbhag `5 · 10^9`, jodiyan hain.
- Ribbon kitna lamba? **1 se 10^6 cm tak.** Ye itna chhota hai ki har mumkin length ke liye 1 box wala array ban sake.
- Kya lengths repeat ho sakti hain? **Haan,** aur repeat maayne rakhta hai: wo ek jodi hai jiska gcd khud wo length hai.

### Output ke baare me sawaal

- Kya jawab hamesha hai? **Haan,** kyunki `n ≥ 2`.
- Jawab kitna bada? **Zyada se zyada `10^6`,** `10^6` cm ke 2 ribbons se. `int` kaafi hai.
- Kya jawab unique hai? **Haan.** Tie ka rule jodi tay karta hai.

Ab task samajh aa gaya. Chalo solution dhoondhte hain.

## Hal tak pahuncho

Pehle kuch cases haath se nikaalte hain.

**Example 1:** `9 4 12 10 6` → `6 3 5`.

**Kyun ye example?** Ye itna chhota hai ki har jodi list ho sake, sabse achhi jodi aage nahi hai, aur 2 sabse lambe ribbons (12 aur 10) sabse achhi jodi **nahi** hain.

**Example 2:** `7 5 7 3` → `7 1 3`.

**Kyun ye example?** Sabse achhi jodi same length ke 2 ribbons hain. Jo program sirf "kaunsi lengths maujood hain?" poochhta hai, wo 7 ko ek baar dekhta hai aur ye jodi chhod deta hai.

**Example 3:** `8 12 9 7` → `4 1 2`.

**Kyun ye example?** 2 sabse lambe ribbons, 12 aur 9, ka gcd 3 hai. Sabse achhi jodi 8 aur 12 hai, gcd 4 ke saath. Ye andaaza khatam karta hai ki "sabse bada gcd sabse bade numbers se aata hai".

Example 1 par index 0 se shuru karte hain aur saari 10 jodiyan list karte hain:

```
pair:  (1,2) (1,3) (1,4) (1,5) (2,3) (2,4) (2,5) (3,4) (3,5) (4,5)
gcd:     1     3     1     3     4     2     2     2     6     2
```

Sabse bada 6 hai, sirf `(3, 5)` par. Ye shabdon me brute force hai: har jodi aazmao, best rakho.

Ab usi example ko doosri taraf se dekho. "Is jodi ka gcd kya hai?" poochhne ki jagah, `d = 12, 11, 10, ...` ke liye poochho "**kya koi jodi hai jiska gcd kam se kam `d` ho?**":

- `d = 12`: gcd 12 ya zyada wali jodi ko 12 ke multiples wali 2 lengths chahiye. Sirf 12 khud ek hai. Nahi.
- `d = 11`: koi length 11 ka multiple nahi. Nahi.
- `d = 10`: sirf 10. Nahi.
- `d = 9`: sirf 9. Nahi.
- `d = 8`: koi nahi. Nahi.
- `d = 7`: koi nahi. Nahi.
- `d = 6`: 12 aur 6. **Haan.** To kisi jodi ka gcd kam se kam 6 hai, aur kyunki har bada `d` fail hua, jawab theek 6 hai.

Isme 10 gcds ki jagah 7 chhote checks lage. `5 · 10^9` jodiyon aur `d` ki sirf `10^6` mumkin values ke saath, sawaal ka ye ulta roop hi poora solution hai.

Observations:

- **`d`, `gcd(x, y)` ko theek tab divide karta hai jab `d`, `x` aur `y` dono ko divide kare.** Ye common divisor ki definition hai, aur gcd unme sabse bada hai.
- **To kisi jodi ka `gcd ≥ d` hai jab bhi kam se kam 2 lengths `d` ke multiples hon.** Unka gcd `d` ka multiple hai, isliye kam se kam `d`.
- **Jawab wo sabse bada `d` hai jiske lengths me kam se kam 2 multiples hon.** Agar `g` sabse achha gcd hai, to sabse achhi jodi `g` ke 2 multiples hai, to `d = g` paas hota hai. Paas hone wala koi bada `d` aisi jodi deta jiska gcd kam se kam `d > g` ho, jo namumkin hai.
- **Repeats gine jaate hain.** Length 7 ke 2 ribbons 7 ke 2 multiples hain. Hume har length ki ginti chahiye, haan/naa nahi.
- **Values chhoti hain.** Zyada se zyada `10^6` alag lengths, to count array `cnt[v]` aaraam se fit hota hai.

### Brute force

Seedha tareeka har jodi aazmaata hai:

```
best = 0
for i = 1 to n:
    for j = i + 1 to n:
        g = gcd(a[i], a[j])
        if g > best: best = g, bi = i, bj = j
print best, bi, bj
```

Ye saaf taur par sahi hai. Ye har jodi dekhta hai, aur kyunki jodiyan `(1, 2), (1, 3), ..., (2, 3), ...` order me aati hain aur best sirf strictly bade gcd par badalta hai, jo jodi ye rakhta hai wo sabse chhote `i`, phir sabse chhote `j` wali hai. Hamara `brute.py` theek yahi karta hai.

Ye kitna slow hai? `n · (n - 1) / 2` jodiyan: `n = 10^5` ke liye ye lagbhag `5 · 10^9` gcds hai, aur `10^6` tak ke numbers ka har gcd lagbhag 30 Euclid kadam tak leta hai. `10^9` simple steps per second par bhi ye minutes hai. `n = 10^5` wale hamare tests par C++ version 1 second limit ke 3 guna se kaafi zyada chalta hai.

> **Note:** Jab `n` bada ho par **values** chhoti, to items dekhne ki jagah values gino. Items ki jodiyon ka sawaal aksar is sawaal me badal jaata hai ki har value wale kitne items hain, aur yahan sirf `10^6` values hain.

### Optimal

Plan observations se nikalta hai: **har length gino, phir `d` ko upar se aazmao, aur 2 multiples wale pehle `d` par ruko.**

1. `M = max(a)` lo. `cnt[0..M]` banao jahan `cnt[v]` = length `v` wale ribbons ki ginti.
2. `d = M, M - 1, ..., 1` ke liye: `M` tak ke multiples ka `cnt[d] + cnt[2d] + cnt[3d] + ...` jodo. Jaise hi jod 2 tak pahunche, ruko: `g = d` jawab hai.
3. Position 1 se ribbons par chalo aur pehli 2 positions lo jinki length `g` se divide hoti hai. `g` aur wo 2 positions print karo.

Kadam 2 hamesha rukta hai, zyada se zyada `d = 1` par, jahan saari `n ≥ 2` lengths multiples hain.

**Kadam 2 ka kharcha kitna hai?** `d` ki 1 value ke liye ye `M / d` boxes dekhta hai. Sabse bure case me (jawab 1 hai) ye har `d` aazmaata hai, aur kul

```
M/1 + M/2 + M/3 + ... + M/M = M · (1 + 1/2 + ... + 1/M) ≈ M · ln M
```

Ye **harmonic sum** hai. `M = 10^6` ke liye `ln M ≈ 13.8`, to lagbhag `1.4 · 10^7` box visits. `5 · 10^9` gcds ke saamne ye bahut chhota hai. Aur jab jawab bada ho, kadam 2 jaldi rukta hai: agar jawab `g` hai, to sirf `M` se `g` tak ke `d` aazmaye jaate hain. C++ aur Java references 1 `d` ki walk ko bhi ginti 2 hote hi rok dete hain.

`1 + 1/2 + 1/3 + ... + 1/M` sirf lagbhag `ln M` kyun hai? Terms ko doguna hote blocks me baanto: `1`, phir `1/2 + 1/3`, phir `1/4 + 1/5 + 1/6 + 1/7`, phir `1/8` se `1/15` tak ke 8 terms, waghera. Har block me `2^k` terms hain, har ek zyada se zyada `1/2^k`, to har block zyada se zyada 1 jodta hai. `M` tak sirf lagbhag `log2 M + 1` blocks hain, `M = 10^6` ke liye lagbhag 21. To jod zyada se zyada lagbhag 21 hai, aur asli value `ln M ≈ 13.8` ke kareeb hai. Asli constant jo bhi ho, baat wahi hai: **har** `d` ke multiples par chalna `1..M` par ek baar chalne se sirf chhote factor zyada padta hai.

Ye bhi dhyaan do ki ye kharcha `M`, sabse badi length, par depend karta hai, `n` par nahi. `999983` aur `999979` cm ke 2 ribbons bhi walk ko 1 tak har `d` aazmaane par majboor karte hain, lagbhag `1.4 · 10^7` box visits. Ye ab bhi tez hai, par iska matlab hai ki time ka sabse bura case "kuch badi values jo kuch share nahi karti" hai, "bahut saari values" nahi.

**Kadam 3 sahi kyun hai?** Hume gcd theek `g` wali pehli jodi `(i, j)` chahiye. `g` ke multiples wali koi bhi 2 lengths lo. Unka gcd `g` ka multiple hai, to kam se kam `g`. Ye `g` se zyada nahi ho sakta, kyunki `g` kisi bhi jodi ka sabse bada gcd hai. To ye theek `g` hai. Doosre shabdon me, **jawab tak pahunchne wali jodiyan theek `g` ke multiples ki jodiyan hain**. Sabse chhote `i` aur phir sabse chhote `j` wali jodi bas list me `g` ke pehle 2 multiples hain. Ye `a[i] % g == 0` ke saath ribbons par 1 pass hai.

Example 1 par chalte hain. `M = 12` aur counts hain:

```
v:      1 2 3 4 5 6 7 8 9 10 11 12
cnt[v]: 0 0 0 1 0 1 0 0 1  1  0  1
```

- `d = 12`: `cnt[12] = 1`. Jod 1.
- `d = 11`: `cnt[11] = 0`. Jod 0.
- `d = 10`: `cnt[10] = 1`. Jod 1.
- `d = 9`: `cnt[9] = 1`. Jod 1.
- `d = 8`: `cnt[8] = 0`. Jod 0.
- `d = 7`: `cnt[7] = 0`. Jod 0.
- `d = 6`: `cnt[6] + cnt[12] = 1 + 1 = 2`. Ruko: `g = 6`.

Ab kadam 3: lengths `9 4 12 10 6`. `9 % 6 = 3`, `4 % 6 = 4`, `12 % 6 = 0` (position 3), `10 % 6 = 4`, `6 % 6 = 0` (position 5). Hum `6 3 5` print karte hain.

Example 2: `7 5 7 3`, `M = 7`, `cnt[7] = 2`. `d = 7` par jod pehle hi 2 hai, to `g = 7`, aur 7 ke pehle 2 multiples positions 1 aur 3 hain. Hum `7 1 3` print karte hain.

Example 3 dikhata hai ki walk un values ke paas se guzarti hai jo maujood hain par akeli hain. `8 12 9 7`, `M = 12`, `cnt[7] = cnt[8] = cnt[9] = cnt[12] = 1` ke saath:

- `d = 12`: jod 1. `d = 11` aur `d = 10`: jod 0.
- `d = 9`: jod 1. `d = 8`: jod 1. `d = 7`: jod 1.
- `d = 6`: `cnt[6] + cnt[12] = 0 + 1 = 1`. `d = 5`: jod 0.
- `d = 4`: `cnt[4] + cnt[8] + cnt[12] = 0 + 1 + 1 = 2`. Ruko: `g = 4`.

4 se divide hone wali pehli 2 lengths 8 (position 1) aur 12 (position 2) hain, to hum `4 1 2` print karte hain. Dekho kaise `d = 6` ne 12 to paaya par doosra multiple nahi: akela 12 jodi nahi bana sakta.

Ek beech ka raasta bhi jaanne laayak hai. Har length ke divisors O(sqrt(v)) me jodiyon `(k, v / k)` se list karo, aur gino ki har divisor kitni lengths ko divide karta hai. Kam se kam do baar gina gaya sabse bada divisor jawab hai. Ye lagbhag `n · sqrt(M) = 10^5 · 10^3 = 10^8` kadam hai: saari jodiyon se kaafi behtar, par harmonic walk se lagbhag 7 guna zyada kaam, aur walk ka code bhi chhota hai. Jab values chhoti hon, multiples par chalna divisors list karne se behtar hai.

Ab lalchaane wale galat mod.

Pehla hai count ki jagah **presence** array rakhna: `present[v] = true` agar kisi ribbon ki length `v` hai. Ye kaafi lagta hai, kyunki "`d` ka ek multiple maujood hai" haan/naa wali baat lagti hai. Example 1 par ye chal bhi jaata hai, kyunki saari lengths alag hain. **Par ye galat jawab deta hai!** Example 2 par `present[7]` sirf 1 hai, to `d = 7` par 7 ke multiples par `present` ka jod 1 hai, 2 nahi, aur program `d = 1` tak neeche jaata hai: ye `1 1 2` print karta hai. Seekh: jab tum **items** ginte ho, to repeats bhi items hain. Count array ko "kitne" store karna chahiye, "hai ya nahi" nahi.

Doosra andaaza hai "sabse bada gcd 2 sabse bade numbers se aata hai". Ye maanne laayak lagta hai, kyunki gcd kabhi jodi ke chhote number se zyada nahi ho sakta, to bade numbers me bade gcd ki "jagah" hai. Example 3 par 2 sabse bade 12 aur 9 hain gcd 3 ke saath, jabki 8 aur 12 ka gcd 4 hai. Jagah aur common divisor ek cheez nahi.

Teesra jodi ke baare me hai, gcd ke nahi. Kuch programs `g` sahi dhoondhte hain, phir `g` ka pehla multiple aur `g` ka **aakhri** multiple chunte hain. `10 30 70 110 7 130` par ye `10 1 6` print karta hai, par statement sabse chhota `j` maangta hai, jo 2 hai. Jab statement 2 indices ke liye tie rule de, to rule ko 3 ya zyada candidates wale case par check karo.

Chautha loop ki disha hai. Jo program `d = 1, 2, 3, ...` aazmaata hai aur 2 multiples wale **pehle** `d` par rukta hai, wo hamesha `d = 1` par rukta hai, kyunki har length 1 ka multiple hai. Ye har us test par 1 print karta hai jo poora coprime nahi. Upar ki taraf jaana sirf bina early stop ke theek hai, paas hone wala **aakhri** `d` rakh kar; ye sahi hai, par ye hamesha poora `M ln M` chukaata hai, jabki neeche wali walk aksar kuch kadmon me ruk jaati hai.

> **Note:** "`d` ko upar se, pehle chalne wale par ruko" wala loop sirf tab sahi hai jab "chalna" theek "jawab kam se kam `d` hai" ka test ho. Yahan hai: `d` ke 2 multiples theek tab maujood hain jab kisi jodi ka gcd kam se kam `d` ho. Early stop par bharosa karne se pehle ye vaakya zor se bolo.

**C++: count array, phir upar se walk.**

```cpp
vector<int> cnt(M + 1, 0);
for (int v : a) cnt[v]++;
int best = 1;
for (int d = M; d >= 1; d--) {
    int multiples = 0;
    for (int m = d; m <= M && multiples < 2; m += d) multiples += cnt[m];
    if (multiples >= 2) { best = d; break; }
}
int i1 = -1, i2 = -1;
for (int i = 0; i < n && i2 < 0; i++) {
    if (a[i] % best != 0) continue;
    if (i1 < 0) i1 = i; else i2 = i;
}
cout << best << " " << i1 + 1 << " " << i2 + 1 << "\n";
```

Andar ka loop `multiples` ke 2 hote hi rukta hai, to bade `d` ke liye ye aksar sirf 1 ya 2 boxes dekhta hai. `m += d` kabhi overflow nahi hota, kyunki `m ≤ M + d ≤ 2 · 10^6`. Program ke andar positions 0-based hain, to hum `i1 + 1` aur `i2 + 1` print karte hain.

**Java: wahi `int[]` ke saath.**

```java
int[] cnt = new int[M + 1];
for (int v : a) cnt[v]++;
int best = 1;
for (int d = M; d >= 1; d--) {
    int multiples = 0;
    for (int m = d; m <= M && multiples < 2; m += d) multiples += cnt[m];
    if (multiples >= 2) { best = d; break; }
}
int i1 = -1, i2 = -1;
for (int i = 0; i < n && i2 < 0; i++) {
    if (a[i] % best != 0) continue;
    if (i1 < 0) i1 = i; else i2 = i;
}
System.out.println(best + " " + (i1 + 1) + " " + (i2 + 1));
```

Count array me `10^6 + 1` ints hain, lagbhag 4 MB. `10^5` lengths `In` reader se padho; itne input par `Scanner` saaf taur par slow hoga.

## Code likho

Agar sawaal ka ulta roop saaf hai, to ye hissa chhota hai. Pehle sanity checks:

- Kya `cnt[v]` har ribbon ginta hai, taaki repeats jud jaayein?
- Kya array ka size `M + 1` hai, `M = max(a)` ke saath?
- Kya `d`, `M` se **neeche** jaata hai, aur kam se kam 2 multiples wale pehle `d` par rukta hai?
- Kya rukne ki shart `≥ 2` hai, `≥ 1` nahi?
- Kya 2 positions `g` ke pehle 2 multiples hain, order me?
- Kya print hui positions 1-based hain?

Memory ke baare me: count array me `M + 1 ≤ 10^6 + 1` boxes hain. Ye C, C++, Java aur JavaScript (`Int32Array`) me `int` ke roop me lagbhag 4 MB hai, aur chhote integers ki Python list ke roop me lagbhag 8 MB, sab 256 MB ke kaafi andar. Fixed `10^6 + 1` ki jagah `M = max(a)` se size dena chhote tests ko bhi sasta banata hai, kyunki 12 tak ki lengths wale test ko sirf 13 boxes chahiye.

[[code-tabs]]

Saare 5 programs count array banate hain, multiples par harmonic loop ke saath `d` ko `M` se neeche chalaate hain, aur phir jawab se divide hone wali pehli 2 positions lete hain. Python `d` ke saare multiples ke counts 1 slice `sum(cnt[d::d])` se jodta hai, jo C speed par chalta hai, to sabse bura case bhi, jahan jawab 1 hai, ek second se kaafi kam leta hai. C, C++, Java aur JavaScript andar ka loop 2 multiples milte hi rok dete hain. Java input `In` reader se padhta hai.

## Jaancho aur seekho

Example 1 par code chalaate hain aur `d` ko tab tak neeche aate dekhte hain jab tak 2 lengths use share na karein.

[[visual:max-gcd-dry-run]]

`d = 12` se `7` tak, zyada se zyada 1 length `d` ka multiple hai. `d = 6` par lengths 6 aur 12 dono hain, to jawab 6 hai, aur pehle 2 ribbons jinki length ko 6 divide karta hai, ribbons 3 aur 5 hain.

**Time complexity:** O(M log M + n). Ginna O(n) hai, `d` aur uske multiples par walk zyada se zyada `M/1 + M/2 + ... + M/M ≈ M ln M` hai, `M = 10^6` ke liye lagbhag `1.4 · 10^7`, aur jodi dhoondhna O(n) hai. Saari jodiyan lagbhag `5 · 10^9` gcds hoti.

**Space complexity:** count array ke liye O(M), plus lengths ke liye O(n).

Dilchasp observations:

- **"Is jodi ka gcd kya hai?" ko "kya koi jodi `d` tak pahunchti hai?" me badalna** `n^2` jodiyon ki jagah `M` checks rakhta hai.
- **Harmonic sum `M/1 + M/2 + ... ≈ M ln M`** "har `d` ke liye uske multiples par chalo" ka kharcha hai. Ye is chapter me har jagah aata hai: divisor counts, divisor sums, saare numbers ke liye φ.
- **Upar se aazmaana maximum muft me deta hai.** Pehli safalta hi jawab hai, to kisi `best` ko update nahi karna padta.
- **Maximum tak pahunchne wali jodiyan theek uske multiples ki jodiyan hain,** jo tie rule ko ek simple scan bana deta hai.
- **Jawab kabhi doosri sabse badi length se bada nahi hota, repeats gin kar.** gcd kabhi apni jodi ke chhote number se zyada nahi hota, aur har jodi ka chhota sadasya zyada se zyada doosri sabse badi length hai.

Code par bharosa karne se pehle sochne laayak edge cases:

- **`n = 2`:** theek 1 jodi hai, `(1, 2)`, aur jawab `gcd(a[1], a[2])` hai. Walk use dhoondhti hai, aur scan positions 1 aur 2 dhoondhta hai.
- **Saari lengths 1:** `M = 1`, count array me 2 boxes, aur `d = 1` ke ek saath `n` multiples. Jawab `1 1 2` hai.
- **Sabse bada jawab:** `10^6` cm ke 2 ribbons. Walk apne bilkul pehle kadam `d = 10^6` par `cnt[10^6] = 2` ke saath rukti hai.
- **Badi values ke saath jawab 1:** walk poora neeche tak jaati hai. Ye sabse slow case hai aur phir bhi tez hona chahiye.
- **Kai ties:** `g` ke multiples ki har jodi tie hai, to scan ko doosre multiple par rukna chahiye, aage nahi badhna.

Humne kaise test kiya:

- Brute force ne, order me saari jodiyan, har chhota test aur samples check kiye.
- Jin tests me sabse achhi jodi ki lengths barabar hain, wo presence array pakadte hain.
- Jin tests me 2 sabse badi lengths sabse achhi jodi nahi hain, wo "2 sabse bade" wala andaaza pakadte hain.
- Jawab ke 3 ya zyada multiples wale tests, jaise `10 30 70 110 7 130`, galat `j` pakadte hain.
- Pairwise coprime lengths (alag primes aur 1s) wale tests jawab 1 banaate hain, to walk ko poora neeche jaana padta hai: time ka sabse bura case.
- `n = 10^5` wale tests saari jodiyon wale version ko time limit se kaafi upar chalaate hain.
- Jawab `10^6` aur sabse badi lengths par jawab 1 wale tests output ke dono sire check karte hain.

Aam galtiyan:

- Set ya presence array se ginna, jisse repeats kho jaate hain.
- 2 sabse badi values ki jodi banana.
- `d` ko neeche se shuru karke pehli safalta par rukna, jo 1 deta hai.
- Pehle 2 ki jagah pehla aur aakhri multiple print karna.
- 0-based positions print karna.
- Saari jodiyan aazmaana, jo bahut slow hai.

Is chapter ke related problems: `largest-common-step` (poori list par fold kiya gcd, differences se), `divisor-count-and-sum` (wahi "har `d` ke multiples par chalo" loop, saare `x` ke liye `d(x)` aur `σ(x)` bharne ke liye), aur `square-product-pairs` (ek aur jodi ginti jo values ki ginti ban jaati hai).

Interview follow-ups:

- **Agar har prefix `a[1..k]` ke liye sabse bada gcd print karna ho to?** Ribbons ek-ek karke lo; har nayi length ke divisors list karo aur har divisor ki ginti badhao; jawab ab tak kam se kam do baar dikha sabse bada divisor hai, jo sirf badhta hai. Lagbhag `n · sqrt(M)` kaam.
- **Agar sawaal 2 ki jagah kinhi `k` ribbons ka sabse bada gcd ho to?** Wahi walk chalti hai: kam se kam `k` multiples wale pehle `d` par ruko.
- **Agar har `d` ke liye gcd theek `d` wali jodiyon ki ginti chahiye to?** `c(d)` = `d` ke multiples gino, to `c(d) · (c(d) - 1) / 2` jodiyon ka gcd `d` se divide hota hai; phir upar se chalte hue `2d, 3d, ...` ki ginti ghataao. Ye multiples par inclusion–exclusion hai, baad ka topic.
- **Agar values `10^12` tak jaayein par `n` chhota ho, jaise 2000?** Count array namumkin hai; saari jodiyan, lagbhag `2 · 10^6` gcds, tab sahi tool hai.
- **Agar sawaalon ke beech ribbons jode aur hataaye ja sakein to?** `cnt[v]` ko update rakho, aur har sawaal ke liye `d` ko phir upar se chalao. Agar sawaal bahut hon, to har `d` ke liye current multiples ki ginti rakho, har jodi ya hatayi length ke divisors se update hoti hui, aur ek structure jo kam se kam 2 ginti wala sabse bada `d` lautaye.
- **Agar sabse bada lcm poochha jaaye to?** Ye kaafi mushkil samasya hai; yahan ki trick isliye chalti hai kyunki gcd "sabse bada common divisor" hai, jise multiples test kar sakte hain.

**Revision card:** repeats ke saath `cnt[v]`; `d = M` se 1 tak, `multiples = cnt[d] + cnt[2d] + ...`; `≥ 2` wala pehla `d` hai `g`; `M ln M` kadam; jodi = pehli 2 positions jahan `a[i] % g == 0`.

**Jab jodiyan bahut hon par values kam, to values ke baare me poochho: 2 multiples wala sabse bada `d` sabse bada gcd hai, aur harmonic sum khoj ko sasta rakhta hai.**
