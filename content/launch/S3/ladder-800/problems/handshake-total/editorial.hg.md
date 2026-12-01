## Samasya

**`t` leagues hain. Ek league me `n` teams hain, aur har 2 teams aapas me theek ek baar khelti hain, sivaay iske ki `m` block teams me se koi 2 dobara nahi milti. Har league ke liye matches ki ginti print karo.**

```
Input:
3
4 0
6 3
5 5

Output:
6
12
0
```

Pehli league me koi block nahi, to 4 teams ki har jodi khelti hai: 6 match. Doosri league me 6 teams 15 jodiyan banati hain, aur 3 block teams un me se 3 banati hain, to 15 - 3 = 12 match bachte hain. Teesri league me saari 5 teams block ki hain, to har jodi chhoot jaati hai aur jawab 0 hai.

## Samasya samjho

Kahaani: Rohtak ki district kabaddi league ek league round khelti hai jahan har 2 teams ek baar milti hain. Kuch teams ek hi block se aati hain aur pehle hi aapas me khel chuki hain, to wo mukaable dohraaye nahi jaate. Kahaani ke bina: `n` cheezon ki jodiyan gino, lekin wo jodiyan chhod do jahan dono cheezein `m` cheezon ke ek tay group ki hain.

Is chapter me koi topic tag nahi milta. Tool statement se hi dhoondhna hai, bilkul real contest ki tarah. To dheere padho.

**Statement me clue.** Shabdon ke 3 group tool ki taraf ishaara karte hain.

- **"Every 2 teams play each other exactly once".** Ye jodiyon ki ginti hai. Order maayne nahi rakhta: team A vs team B wahi match hai jo team B vs team A. Jab bhi statement kahe "in me se har 2, ek baar", to pair count `n(n - 1)/2` socho.
- **"No 2 of these `m` teams meet again".** Ye jodiyon ka ek doosra, chhota set hatata hai. Block teams ab bhi block ke bahar ki har team se khelti hain; sirf block ke andar ki jodiyan gayab hain.
- **`n ≤ 10^9`.** Ye limit ek saath 2 baatein kehti hai. Pehli, tum teams par chal nahi sakte: 10^9 teams wali 1 league bhi bahut zyaada steps hai. Formula chahiye. Doosri, jawab lagbhag `10^9 · 10^9 / 2` hai, yaani `5 · 10^17`. Ye 32-bit `int` me fit nahi hota, jiski sabse badi value 2147483647 hai, `2 · 10^9` se thoda zyaada.

> **Note:** CF 800 par size limits statement ka hissa hain. Jis value ko khud se multiply karte ho us par `10^9` jaisi limit type ke baare me chetavni hai, sirf time ke baare me nahi.

Match kya nahi hai:

- Team kabhi khud se nahi khelti, to `n` teams `n · n` match nahi banati.
- Ek jodi ek baar khelti hai, do baar nahi, to hum 2 se divide karte hain.
- `m = 0` aur `m = 1` dono kuch nahi hatate: 1 block jodi banane ke liye 2 block teams chahiye.

Hal ka dhaancha:

```
read t -> for each league: read n and m -> all pairs minus block pairs -> print 1 number
```

## Hal tak pahuncho

**Step 1: block ke bina jodiyan gino.** `n` teams me se har ek baaki `n - 1` teams se milti hai. Isse `n · (n - 1)` mulaakaatein milti hain, lekin har match do baar gina gaya: uski 2 teams me se har ek se ek baar. To jodiyon ki ginti `n(n - 1)/2` hai.

**Example 1:** `n = 4`, `m = 0` → 6.

**Kyun ye example?** Ye itna chhota hai ki haath se list ho jaaye. Teams ko A, B, C aur D kaho. Jodiyan AB, AC, AD, BC, BD aur CD hain: 6 jodiyan. Formula `4 · 3 / 2 = 6` deta hai. Ye ye bhi dikhata hai ki 2 kahan se aata hai: A, AB ko "B ke khilaaf mera match" ginta hai, aur B wahi AB "A ke khilaaf mera match" ginta hai.

**Step 2: block kya hatata hai?** Block team ab bhi block ke bahar ki har team se khelti hai. Sirf wo jodi gayab hai jahan dono teams block ki hain. Block teams aisi `m(m - 1)/2` jodiyan banati hain, Step 1 wali hi soch se. To:

```
matches = n(n - 1)/2 - m(m - 1)/2
```

**Example 2:** `n = 6`, `m = 3` → 12.

**Kyun ye example?** Maan lo block teams A, B aur C hain, aur baaki D, E aur F. Saari 6 teams `6 · 5 / 2 = 15` jodiyan banati hain. Block ke andar AB, AC aur BC chhoot jaati hain: `3 · 2 / 2 = 3` jodiyan. To 12 match khele jaate hain. Seedha gin kar bhi check kar sakte ho: 3 non-block teams aapas me 3 match khelti hain (DE, DF, EF), aur 3 block teams me se har ek baaki 3 me se har ek se khelti hai: 9 match. 3 + 9 = 12. Ginne ke 2 tareeke, 1 jawab.

**Example 3:** `n = 5`, `m = 5` → 0.

**Kyun ye example?** Har team block me hai. Saari `5 · 4 / 2 = 10` jodiyan block jodiyan hain, to kuch nahi bachta: `10 - 10 = 0`. Ye check karta hai ki formula us case ko sambhaalta hai jahan block poori league hai, aur hum kuch nahi ke bajaay 0 print karte hain.

**Example 4:** `n = 7`, `m = 2` → 20.

**Kyun ye example?** 2 teams ka block theek 1 match hatata hai, kyunki 2 teams 1 jodi banati hain. `7 · 6 / 2 = 21`, minus 1, 20 hai. 1 team ka block kuch bhi nahi hatata.

Chhote cases ko ek table me rakhte hain aur har ek par formula check karte hain:

| `n` | `m` | Saari jodiyan `n(n - 1)/2` | Block jodiyan `m(m - 1)/2` | Match |
|---|---|---|---|---|
| 4 | 0 | 6 | 0 | 6 |
| 6 | 3 | 15 | 3 | 12 |
| 5 | 5 | 10 | 10 | 0 |
| 7 | 2 | 21 | 1 | 20 |
| 10 | 4 | 45 | 6 | 39 |
| 1 | 1 | 0 | 0 | 0 |

**`n(n - 1)/2` hamesha poora number kyun hai?** `n` aur `n - 1` paas-paas ke 2 numbers hain, to un me se 1 even hai. Unka product even hai, aur use aadha karne par koi remainder nahi bachta. Code ke liye ye maayne rakhta hai: 2 se integer division exact hai, to rounding ki koi chinta nahi.

**Jawab kabhi negative kyun nahi?** `m ≤ n`, aur block jodiyan saari jodiyon ka ek hissa hain. Hissa kabhi poore se bada nahi ho sakta.

**Check ke liye ginne ka doosra tareeka.** Teams ko `m` block teams aur `k = n - m` baaki teams me baanto. Match 2 cases me khela jaata hai. Ya to dono teams block ke bahar hain: `k(k - 1)/2` match. Ya 1 team andar aur 1 bahar hai: har block team har bahar wali team se milti hai, to `m · k` match. Total `k(k - 1)/2 + m · k` hai. `n = 10`, `m = 4` ke liye `k = 6` milta hai, to `15 + 24 = 39`, wahi jo `45 - 6`. Dono sides expand karke tum prove bhi kar sakte ho ki 2 formulas hamesha barabar hain, lekin yahan bharosa karne ke liye table ki kuch rows check karna kaafi hai. Dono formulas O(1) hain. Hum "saari jodiyan minus block jodiyan" use karte hain kyunki wo chhota hai, aur usme galti ki jagah kam hai.

**Ek lalchane wala galat mod: `m` minus karo.** "Block me `m` teams hain, to `m` match kho gaye." Sample `5 5` par ye `10 - 5 = 5` dega. **Lekin ye galat jawab deta hai!** Jo khota hai wo block teams ki jodiyan hain, block teams nahi. 5 block teams 10 jodiyan banati hain, to saare 10 match kho jaate hain aur jawab 0 hai. Hamesha poocho: theek kya hata rahe hain, ek cheez ya cheezon ki jodi?

Ab size. Sabse badi league me `n = 10^9` aur `m = 0` hai. Jawab `10^9 · (10^9 - 1) / 2 = 499999999500000000` hai, lagbhag `5 · 10^17`. Signed 64-bit integer lagbhag `9.2 · 10^18` tak rakhta hai, to jawab aaram se fit hota hai, aur aadha karne se pehle ka product `n(n - 1)` bhi (`10^18` se thoda kam) fit hota hai. 32-bit `int` sirf 2147483647 tak rakhta hai. To formula ki har value 64-bit honi chahiye.

### Brute force

Teams ki har jodi list karo aur khele jaane wali gino. Teams ko 0 se number karo, aur maano block teams 0 se `m - 1` tak hain.

```
matches = 0
for i = 0 .. n-1:
    for j = i+1 .. n-1:
        if not (i < m and j < m): matches = matches + 1
print matches
```

Andar ka loop `i + 1` se shuru hota hai, to har jodi ek baar gini jaati hai, aur team kabhi khud se nahi milti. Ye definition ko code me likhna hai, to saaf sahi hai. Har league ka kharcha lagbhag `n^2 / 2` steps: `n = 10` ke liye theek, aur `n = 10^9` ke liye lagbhag `5 · 10^17` steps. Hum ise sirf chhote tests check karne ke liye use karte hain.

Pehla speed-up hai team dar team ginna. Team `i` apne baad ki `n - 1 - i` teams se khelti hai; agar `i` block team hai, to uske baad wali block teams se match nahi hota. Ye har league O(`n`) hai. 1 badi league ke liye phir bhi 10^9 steps, aur `10^4` leagues ke liye `10^13` tak. Bahut dheema: limit `n ≤ 10^9` formula maang rahi hai.

### Optimal

Formula seedha nikaalo:

```
all_pairs   = n * (n - 1) / 2
block_pairs = m * (m - 1) / 2
print all_pairs - block_pairs
```

Ye har league O(1) hai. Sahi karne wali bas ek cheez type hai, aur yahi wo jagah hai jahan zyaadatar galat submissions fail hote hain.

**C++.** `n` aur `m` ko `long long` me padho:

```cpp
long long n, m;
cin >> n >> m;
long long ans = n * (n - 1) / 2 - m * (m - 1) / 2;
```

Aam bug hai `int n; ... long long ans = n * (n - 1) / 2;`. Left side `long long` hai, to ye safe dikhta hai. Hai nahi. C++ pehle right side nikaalta hai, apne operands ke types se. `n` aur `n - 1` `int` hain, to product 32 bits me banta hai aur wrap ho jaata hai. Uske baad hi pehle se toota hua value `ans` me copy hota hai. Agar `n` ko `int` hi rakhna hai, to `1LL * n * (n - 1) / 2` likho: `1LL` pehla multiplication 64-bit bana deta hai, aur baaki uske peechhe chalta hai.

**Java.** Wahi rule `long` ke saath: `long n = ...; long ans = n * (n - 1) / 2 - m * (m - 1) / 2;`. `int n` ho to `1L * n * (n - 1) / 2` ya `(long) n * (n - 1) / 2` likho. Dhyaan do cast kahan hai: `(long) (n * (n - 1))` bahut der se cast karta hai, jab `int` product wrap ho chuka. Java overflow par crash nahi karta; chupchaap galat number deta hai, aksar negative.

**Python.** Integers ka koi fixed size nahi, to `n * (n - 1) // 2` hamesha exact hai. `//` use karo, `/` nahi: `/` float lautaata hai, aur float me `double` wali hi rounding problem hai.

**JavaScript.** Normal number ek `double` hai, sirf `2^53` tak exact, lagbhag `9 · 10^15`. Hamara jawab `5 · 10^17` ho sakta hai, to `BigInt` use karo: input par `BigInt(x)`, aur formula me `1n`, `2n`. `BigInt` ko `String(...)` se print karne par digits bina `n` ke aate hain.

**Seedha `double` kyun nahi?** Ye safe lagta hai kyunki `double` lagbhag `10^308` tak ke numbers rakh sakta hai. Lekin ye sirf lagbhag 15 se 16 significant digits rakhta hai. Hamare jawab me 18 digits hain. `n = 999999999` ke liye exact jawab `499999998500000001` hai, aur `double` use `499999998500000000` ki tarah rakhta hai. **Lekin ye galat jawab deta hai!** Aakhri digit round ho jaata hai, aur exact checker alag number dekhta hai. Bade integers ke liye integer types chahiye, floating point nahi.

> **Note:** "Bada" ke 2 matlab hain. `double` bada *size* sambhaalta hai (bahut saare zero). 64-bit integer bahut saare *exact digits* sambhaalta hai. Counting problems ko exact digits chahiye.

**Limit `t ≤ 10^4`.** O(1) formula ke saath `10^4` leagues kuch bhi nahi. Phir bhi output 1 string me banao aur ek baar print karo; yahan is aadat ka kuch kharcha nahi, aur bade output wale problems me ye bachaati hai.

## Code likho

Type karne se pehle check karo:

- Kya `n` aur `m` 64-bit type (`long long`, `long`, `BigInt`) me padhe gaye?
- Kya har multiplication usi type me hota hai, baad me cast nahi?
- Kya pair count integer division se aadha hota hai?
- Kya block jodiyan `m(m - 1)/2` hain, `m` nahi?
- Kya har league ki theek 1 line hai, 0 match wali leagues bhi?

[[code-tabs]]

Saare 5 versions `n` aur `m` ko 64-bit values ki tarah padhte hain, saari jodiyan aur block jodiyan nikaalte hain, minus karte hain, aur har league ki 1 line output me jodte hain, jo aakhir me ek baar print hota hai. JavaScript version maths `BigInt` me karta hai, aur Python version `//` use karta hai.

## Jaancho aur seekho

Chalo sample 1 par Python version dekhte hain.

[[visual:pairs-dry-run]]

League 1: 4 teams 6 jodiyan banati hain, aur `m = 0` ke saath koi block jodi nahi, to jawab 6 hai. League 2: 6 teams 15 jodiyan banati hain, 3 block teams un me se 3 banati hain, aur 15 - 3 = 12. League 3: 5 teams 10 jodiyan banati hain, aur saari 5 teams block me hain, to 10 - 10 = 0.

Edge cases haath se:

- `n = 1`: 0 jodiyan, jawab 0.
- `m = 0` ya `m = 1`: koi block jodi nahi, jawab `n(n - 1)/2`.
- `m = n`: har jodi block jodi hai, jawab 0.
- `m = n - 1`: block ke bahar sirf 1 team hai, aur wo baaki sab se khelti hai: jawab `n - 1`. Check: `n(n - 1)/2 - (n - 1)(n - 2)/2 = (n - 1)(n - (n - 2))/2 = n - 1`.
- `n = 46341`: product `46341 · 46340 = 2147441940` abhi bhi 32 bits me fit hota hai. `n = 46342`: product `2147534622` fit nahi hota. Tests ki ye jodi wahi jagah hai jahan `int` version fail hona shuru hota hai.
- `n = 10^9`, `m = 0`: sabse bada jawab, 499999999500000000.

Phir brute force ke khilaaf stress test:

```
for i in $(seq 1 300); do
  echo "$i 0 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Chhote tests me `n ≤ 9` hai, to brute force har jodi list karta hai. Badi leagues ke liye hamara `brute.py` ginne ke doosre tareeke par chala jaata hai, bahar ki jodiyan plus mixed jodiyan, to bade hidden tests bhi ek aise formula se check hote hain jo doosre raaste se mila. Hamara reference har jagah usse match hua. Stress test overflow nahi pakad sakta, kyunki chhote tests kabhi overflow nahi karte. Isliye hidden tests me `n` 46342 ke aas-paas aur `10^9` ke paas bhi hai. Un par `int` version ne negative numbers print kiye aur `double` version ne aakhri digit kho diya. Team dar team loop ne sahi numbers diye, lekin `n = 10^9` wali pehli league par 9 seconds ke baad bhi chal raha tha.

Overflow khud test karne ka jaldi tareeka: apna program `n = 999999999` aur `m = 0` wali 1 league par chalao, aur 499999998500000001 se milao. Negative number matlab `int` product; aakhri digit 0 matlab kahin `double` hai.

**Time complexity:** har league O(1), total O(`t`).

**Space complexity:** output ke alaava O(1).

Dilchasp observations:

- **Ek hi cheez ko ginne ke 2 tareeke.** "Saari jodiyan minus block jodiyan" aur "bahar ki jodiyan plus mixed jodiyan" ek hi number dete hain. `n = 6`, `m = 3` ke liye: `15 - 3 = 3 + 9`. Jab formula par shak ho, use doosre tareeke se gino.
- **Limit ne method chuna.** `n ≤ 10^9` teams par har loop ko mana karta hai, aur 32-bit types ko bhi. Constraints ke 1 number ne dono bata diye.
- **Division exact hai.** `n(n - 1)` hamesha even hai, to integers par `/ 2` kuch nahi khota.

Aam galtiyan:

- `m(m - 1)/2` ki jagah `m` minus karna.
- 2 se divide karna bhoolna, jo har match do baar ginta hai.
- `n · n` use karna, jo team ko khud se khilaata hai.
- Python me `/`, ya kahin bhi `double` use karna, jo 18 digit numbers ko round karta hai.
- Multiplication ke baad cast karna: `(long long)(n * (n - 1))` pehle hi bahut der hai.

**Is problem ka jaal: multiplication ke andar int overflow.** Jawab 64-bit variable me rakha jaata hai, to code safe dikhta hai, lekin `n * (n - 1)` `n` ke type me banta hai. Agar `n` `int` hai, to product `n = 46342` se wrap hota hai, aur galat value `long long` me copy hoti hai. Ye har sample pass karta hai, kyunki samples me `n` chhota hai, aur bade `n` wale hidden tests par fail hota hai. Har submit se pehle har multiplication ko dekho aur poocho: ye product sabse badi kaunsi value tak ja sakta hai, aur kis type me banta hai? Agar ye lagbhag `2 · 10^9` paar kar sakta hai, to pehla operand 64-bit banao (`long long`, `1LL *`, `long`, `1L *`, `BigInt`).

Related problems: is chapter ka `seat-number-walk`, aur problem-solving chapter ka `handshake-count`, jo usi overflow risk ke saath saari jodiyan ginta hai lekin bina block ke.

Interview follow-ups:

- **Agar 2 blocks hon, size `a` aur `b`, aur koi team dono me na ho?** Har block apni andar ki jodiyan hatata hai: `n(n - 1)/2 - a(a - 1)/2 - b(b - 1)/2`. Blocks overlap nahi karte, to koi jodi do baar nahi hatti.
- **Agar har jodi do baar khele, home aur away, sivaay block jodiyon ke, jo ek baar khelti hain?** Tab saari jodiyan `n(n - 1)` match deti hain, aur har block jodi apne 2 me se 1 khoti hai: `n(n - 1) - m(m - 1)/2`. Ab `n(n - 1)` khud jawab ka size hai, `10^18` se thoda kam, abhi bhi 64 bits ke andar.
- **Agar `n` `10^10` ho sakta hai?** Tab `n(n - 1)` lagbhag `10^20` hai, `9.2 · 10^18` se aage. Pehle aadha karo: `n` aur `n - 1` me se jo even hai use 2 se divide karo, phir multiply karo. Jawab, lagbhag `5 · 10^19`, phir bhi signed 64-bit integer me fit nahi hota, to `unsigned long long` (lagbhag `1.8 · 10^19` tak, wo bhi kaafi nahi) ya C++ me `__int128`, Java me `BigInteger`, ya Python ke integers chahiye.
- **Agar jawab modulo `10^9 + 7` print karna ho?** Pehle `n` aur `n - 1` reduce karo, multiply karo, aur 2 ka modular inverse use karo, ya reduce karne se pehle even factor aadha karo.

**Revision card:** match = `n(n - 1)/2 - m(m - 1)/2`, saari jodiyan minus block ke andar ki jodiyan. `n ≤ 10^9` matlab formula, loop nahi, aur multiplication se pehle 64-bit types: `int` `n = 46342` se wrap hota hai, `double` 18th digit round karta hai, aur JavaScript ko `BigInt` chahiye.

**Multiply karne se pehle poocho ki product kitna bada ho sakta hai aur kis type me banta hai: left par 64-bit variable right ke 32-bit product ko nahi bachaata.**
