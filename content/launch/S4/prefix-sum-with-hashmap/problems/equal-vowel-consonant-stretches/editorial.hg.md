## Samasya

**`n` lowercase letters ki ek line `s` di hai. Un tukdon `s[l..r]` (lagaatar letters) ko gino jinme jitne vowels hain utne hi consonants hain. Vowels `a`, `e`, `i`, `o`, `u` hain; baaki har letter, `y` bhi, consonant hai.**

```
Input:
7
chutney

Output:
5
```

Smooth tukde `hu`, `ut`, `utne`, `ne` aur `ey` hain. Har ek me jitne vowels utne consonants hain. `ey` par dhyaan do: yahan `y` consonant hai, to usme 1 vowel aur 1 consonant hai. `chutney` ka koi aur tukda smooth nahi, to jawab 5 hai.

## Samasya samjho

Turant code par mat koodo. Pehle pakka karte hain ki hum kya ginte hain aur ginti kitni badi ho sakti hai.

**Tukda** lagaatar letters ka block hai, `s[l..r]` jahan `l ≤ r`. `n` letters ki line me `n (n + 1) / 2` tukde hote hain: length 1 ke `n`, length 2 ke `n - 1`, aur aise hi neeche length `n` ke 1 tukde tak. Hum un tukdon ko ginte hain jo **smooth** hain: vowels ki ginti consonants ki ginti ke barabar hai.

Wo details jo output tay karti hain:

- **Har tukda apni jagah se gina jaata hai, apne letters se nahi.** `samosa` me tukda `sa` do baar aata hai (letters 1 se 2 aur letters 5 se 6), aur dono gine jaate hain.
- **`y` consonant hai.** Statement yahi kehta hai, aur tests ise check karte hain.
- **Smooth tukde ki length hamesha even hoti hai.** Agar usme `v` vowels aur `v` consonants hain, to length `2v` hai. To akela letter kabhi smooth nahi, aur sabse chhota smooth tukda 2 letters ka hai.
- **Agar kuch smooth nahi, to 0 print karo.** Jaise sirf vowels ki line, ya sirf consonants ki.

Hal ka dhaancha, hal jaanne se pehle:

```
read s -> for every chunk: vowels == consonants? -> count them -> print the count
```

### Input ke baare me sawaal

- Line kitni lambi hai? **1 se 2 · 10^5 letters tak.**
- Kaunse letters? **Sirf `a` se `z`, lowercase.** Line ke andar koi space nahi.
- Kya `n` diya hai? **Haan, pehli line par,** aur doosri line ki string me theek `n` letters hain.

### Output ke baare me sawaal

- Jawab kitna bada ho sakta hai? **Bahut bada.** `bababa...` par (ek consonant, phir ek vowel, baar baar) even length ka har tukda smooth hai. `n = 2 · 10^5` ke liye ye `n^2 / 4 = 10^10` tukde hain. 32-bit `int` lagbhag 2.1 · 10^9 par ruk jaata hai, to ginti ko **C++ me `long long`, Java me `long`** chahiye.
- Kya jawab 0 ho sakta hai? **Haan,** jab koi tukda smooth nahi.

> **Note:** Tukdon ki ginti lagbhag `n^2 / 4` ho sakti hai, chahe har letter chhota sa ho. Jab tum jodiyan ya tukde ginte ho, to pehle sabse badi ginti check karo, sabse badi input value nahi. Yahan letters ki ek chhoti line 10^10 ka jawab deti hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `chutney` → `5`.

**Kyun ye example?** Isme vowels aur consonants bina barabari ke mile hain, smooth tukdon ke andar smooth tukde hain (`ut` aur `ne` `utne` ke andar hain), aur ye `y` par khatam hota hai, jo consonant hona chahiye.

**Example 2:** `samosa` → `9`.

**Kyun ye example?** Letters baari baari aate hain, to even length ka har tukda smooth hai. 9 me se 3 tukde bilkul pehle letter se shuru hote hain: `sa`, `samo` aur `samosa`. Jo hal khaali shuruaat bhool jaata hai, wo sirf 6 ginta hai.

**Example 3:** `rhythm` → `0`.

**Kyun ye example?** Koi vowel hai hi nahi, to jawab 0 hai. Ye ye bhi check karta hai ki `y` ko vowel na maana jaaye: agar maana jaata, to `hy` aur `yt` galti se gine jaate, aur jawab 2 hota.

Chalo Example 1 par index 0 se shuru karke tukde haath se check karte hain. Har vowel ko `V` aur har consonant ko `C` likho:

```
letter:  c  h  u  t  n  e  y
kind:    C  C  V  C  C  V  C
```

`c` se shuru hone wale tukde: `c` (0 V, 1 C), `ch` (0, 2), `chu` (1, 2), `chut` (1, 3), `chutn` (1, 4), `chutne` (2, 4), `chutney` (2, 5). Koi smooth nahi: consonants shuru se aage hain aur kabhi peeche nahi aate.

`h` se shuru: `h`, `hu` (1, 1) smooth hai. `hut` (1, 2), `hutn` (1, 3), `hutne` (2, 3), `hutney` (2, 4). Sirf 1.

`u` se shuru: `ut` (1, 1) smooth, `utn` (1, 2), `utne` (2, 2) smooth, `utney` (2, 3). Ye 2 hain.

`t` se shuru: `tn`, `tne` (1, 2), `tney` (1, 3). Koi nahi. `n` se shuru: `ne` (1, 1) smooth, `ney` (1, 2). `e` se shuru: `ey` (1, 1) smooth. `y` se shuru: bas `y`.

Total `1 + 2 + 1 + 1 = 5`. Chalta hai, par 7 letter ki line ke liye humne 28 tukde dekhe.

Observations:

- **Lagbhag `n^2 / 2` tukde hain.** `n = 2 · 10^5` ke liye ye 2 · 10^10 hain, ek ek karke check karne ke liye bahut zyada.
- **Letters ko numbers me badlo.** Vowel ko +1 aur consonant ko -1 maano. Tab tukda theek tab smooth hai jab uske numbers ka **jod 0** ho. Ye wahi transform hai jo ye chapter baar baar use karta hai: 2 tarah ki cheezein, +1 aur -1, "barabar ginti" ban jaati hai "sum 0".
- **Tukde ka sum running sums ka antar hai.** Agar letter `r` ke baad ka `bal` letter `l` se pehle ke `bal` ke barabar hai, to letters `l` se `r` ka jod 0 hai.
- **To hum barabar running sums ki jodiyan ginte hain.** Same balance wale prefixes ki har jodi 1 smooth tukda hai.

### Brute force

Seedha tareeka har shuruaat aazmata hai aur end ko daayen chalata hai, balance rakhte hue.

```
total = 0
for l = 0 to n - 1:
    b = 0
    for r = l to n - 1:
        b = b + (1 if s[r] is a vowel else -1)
        if b == 0: total = total + 1
print total
```

Ye saaf taur par sahi hai: `b` `s[l..r]` ke vowels minus consonants hai, aur ye theek tab 0 hai jab tukda smooth ho.

Ye kitna dheema hai? Ye har tukde ko ek baar check karta hai, `n (n + 1) / 2` tukde. `n = 2 · 10^5` ke liye ye lagbhag **2 · 10^10 kadam** hain, tez C++ me lagbhag 20 second, jabki limit 1 second hai. Chhote tests par ye accha checker hai, aur yahi hamara `brute.py` hai.

### Optimal

Maano `bal` **running balance** hai: ab tak ke letters ke vowels minus consonants. Kisi letter se pehle `bal = 0`. `chutney` ke liye:

```
position:  start  c   h   u   t   n   e   y
bal:         0   -1  -2  -1  -2  -3  -2  -3
```

Letter `l` se letter `r` tak ke tukde ka balance hai "`r` ke baad ka bal" minus "`l` se pehle ka bal". Ye tab smooth hai jab ye 2 balances **barabar** hon. To: **is row me barabar balances ki har jodi theek 1 smooth tukda hai.**

Upar ki row me jodiyan gino:

- Balance 0 ek baar aata hai (shuruaat). Koi jodi nahi.
- Balance -1 do baar aata hai (`c` ke baad aur `u` ke baad): 1 jodi, tukda `hu`.
- Balance -2 3 baar aata hai (`h`, `t` aur `e` ke baad): 3 jodiyan, tukde `ut`, `utne` aur `ne`.
- Balance -3 do baar aata hai (`n` aur `y` ke baad): 1 jodi, tukda `ey`.

Total `1 + 3 + 1 = 5`. Wahi jawab, aur humne ek bhi tukda list nahi kiya.

Ab hum ise ek pass me kar sakte hain. Letters par chalo, `bal` update karo, aur ek hash map `count` rakho jo har balance ko batata hai ki **ab tak kitne prefixes ka wo balance tha**. Har letter par:

1. `bal` +1 ya -1 se badalta hai.
2. Same balance wala har pichhla prefix ek smooth tukda banata hai jo yahan khatam hota hai. Aise `count[bal]` hain, to `count[bal]` jawab me jodo.
3. Phir ye prefix map me judta hai: `count[bal] += 1`.

Map **`{0: 1}`** se shuru hota hai: khaali prefix, pehle letter se pehle, ka balance 0 hai. Iske bina, pehle letter se shuru hone wale tukdon ka koi saathi nahi hota.

Chalo map ke saath Example 1 chalaate hain:

- Shuru: `count = {0: 1}`, `bal = 0`, `total = 0`.
- `c`: `bal = -1`. `count[-1]` 0 hai, kuch nahi jodo. Ab `count[-1] = 1`.
- `h`: `bal = -2`. 0 jodo. Ab `count[-2] = 1`.
- `u`: `bal = -1`. `count[-1]` 1 hai: 1 jodo, `total = 1` (tukda `hu`). Ab `count[-1] = 2`.
- `t`: `bal = -2`. `count[-2]` 1 hai: 1 jodo, `total = 2` (`ut`). Ab `count[-2] = 2`.
- `n`: `bal = -3`. 0 jodo. Ab `count[-3] = 1`.
- `e`: `bal = -2`. `count[-2]` 2 hai: 2 jodo, `total = 4` (`utne` aur `ne`). Ab `count[-2] = 3`.
- `y`: `bal = -3`. `count[-3]` 1 hai: 1 jodo, `total = 5` (`ey`). Ab `count[-3] = 2`.

Hum 5 print karte hain. Haath wale jawab jaisa hi.

Example 2 shuruaati entry ko kaam karte dikhata hai. `samosa` balances `0, -1, 0, -1, 0, -1, 0` deta hai. Balance 0 `a` (letter 2) ke baad, `o` (letter 4) ke baad aur `a` (letter 6) ke baad aata hai. Letter 2 par ye shuruaat ke saath jodi banata hai: wo `sa` hai. Letter 4 par ye shuruaat aur letter 2 ke saath jodi banata hai: `samo` aur `mo`. Letter 6 par ye 3 pichhle zeros ke saath jodi banata hai: `samosa`, `mosa` aur `sa`. Shuruaat wali jodiyan theek wahi tukde hain jo pehle letter se shuru hote hain.

**Ye sahi kyun hai?** Har smooth tukda `s[l..r]` barabar balances wali theek 1 jodi (`l` se pehle ka prefix, `r` ke baad ka prefix) se judta hai, aur har aisi jodi ek smooth tukda hai. Jab loop letter `r` par hai, map usse pehle ke har prefix ko rakhta hai, khaali wale samet, to `count[bal]` theek un smooth tukdon ki ginti hai jo `r` par khatam hote hain. Saare `r` par inhe jodne se har smooth tukda ek baar gina jaata hai.

Ab lalchaane wale galat mod.

Pehla hai map ke 2 steps ka order. "Naya prefix record karo, phir use dhoondho" natural lagta hai: `count[bal] += 1` aur phir `total += count[bal]`. **Par ye galat jawab deta hai!** Current prefix ab map me hai, to wo khud se jodi banata hai. Wo jodi khaali tukda hai, letter `r + 1` se letter `r` tak, jo tukda hai hi nahi. Har letter 1 zyada jodta hai, to jawab theek `n` se galat hota hai: `chutney` par ye 5 ki jagah 12 print karta hai. Seekh: **pehle map padho, phir usme likho.** Map me sirf current se strictly pehle ke prefixes hone chahiye.

Doosra galat mod hai map ko khaali shuru karna. `chutney` par ye phir bhi 5 print karta hai, kyunki wahan shuruaat ke alawa koi balance 0 nahi. `samosa` par ye 9 ki jagah 6 print karta hai: tukde `sa`, `samo` aur `samosa`, jo pehle letter se shuru hote hain, unhe saathi ke roop me khaali prefix chahiye.

Teesra galat mod hai `int` jawab. Sample ke jawab chhote hain, to ye unhe paas kar leta hai. Par 2 · 10^5 letters tak consonant aur vowel baari baari wali line par jawab 10^10 hai, aur Java me `int` wrap hokar ajeeb, shayad negative, number print karta hai. Map ki values (kitne prefixes ka ek balance hai) `int` me aa jaati hain, kyunki zyada se zyada `n + 1` prefixes hain. Overflow unke **jod** me hota hai.

> **Note:** "Sum `k` wale tukde gino" ke liye map prefixes ginta hai aur `{0: 1}` se shuru hota hai. "Sum `k` wala sabse lamba tukda" ke liye map pehla index store karta hai aur `{0: -1}` se shuru hota hai. Same idea, map me alag value.

**C++: balance `int` me, balance se count tak ka map, jawab `long long` me.**

```cpp
unordered_map<int, long long> count;
count[0] = 1;
int bal = 0;
long long total = 0;
for (int i = 0; i < n; i++) {
    char ch = s[i];
    if (ch == 'a' || ch == 'e' || ch == 'i' || ch == 'o' || ch == 'u') bal += 1;
    else bal -= 1;
    auto it = count.find(bal);
    long long c = (it == count.end()) ? 0 : it->second;
    total += c;
    count[bal] = c + 1;
}
cout << total << "\n";
```

Balance `-n` aur `n` ke beech hai, to `int` me aa jaata hai. Sirf `total` ko 64 bits chahiye.

**Java: wahi `HashMap<Integer, Long>` ke saath.**

```java
HashMap<Integer, Long> count = new HashMap<>();
count.put(0, 1L);
int bal = 0;
long total = 0;
for (int i = 0; i < n; i++) {
    char ch = s.charAt(i);
    if (ch == 'a' || ch == 'e' || ch == 'i' || ch == 'o' || ch == 'u') bal += 1;
    else bal -= 1;
    long c = count.getOrDefault(bal, 0L);
    total += c;
    count.put(bal, c + 1);
}
System.out.println(total);
```

Na dekhe gaye balance ke liye `getOrDefault(bal, 0L)` 0 lautaata hai. String ko `in.next()` se padho; wo 1 token hai, kyunki usme spaces nahi.

## Code likho

Agar balance wali row saaf hai, to code chhota hai. Pehle sanity checks:

- Kya tumhare vowel test me `y` consonant hai?
- Kya map balance 0 ko ek baar gin kar shuru hota hai?
- Kya tum `count[bal]` ko jawab me `count[bal]` badhane se **pehle** jodte ho?
- Kya jawab 64-bit type hai?
- Kya tum line ko 1 token ki tarah padhte ho, theek `n` letters ke saath?

[[code-tabs]]

Python, C++, Java aur JavaScript upar jaisa hash map use karte hain. C program iski jagah saada array use karta hai: balance hamesha `-n` aur `n` ke beech hai, to wo balance me `n` jodta hai aur use `2n + 1` counters ke array me index ki tarah use karta hai. Ye wahi idea hai, ek tez "map" ke saath. JavaScript numbers 2^53 tak exact hain, to 10^10 ka jawab safe hai.

## Jaancho aur seekho

Chalo Example 1 par code chalaate hain aur dekhte hain ki har balance apne pichhle saathi kaise dhoondhta hai.

[[visual:smooth-chunks-dry-run]]

Balances -1, -2, -1, -2, -3, -2, -3 hain. Doosra -1 1 saathi paata hai, doosra -2 1, teesra -2 2, aur doosra -3 1. Total 5 hai.

**Time complexity:** average me O(n). Har letter constant kaam karta hai: 1 comparison chain, 1 map lookup, 1 map update. `n = 2 · 10^5` ke liye ye kuch laakh operations hain, jabki brute force ke 2 · 10^10.

**Space complexity:** map ke liye O(n), jo zyada se zyada `n + 1` balances rakhta hai. C ka array version `2n + 1` counters use karta hai.

Dilchasp observations:

- **2 tarah ki barabar ginti sum 0 ban jaati hai.** Ek tarah ke liye +1, doosri ke liye -1, aur "jitne A utne B" ban jaata hai "sum 0 hai".
- **Sum 0 barabar prefixes ban jaata hai.** Sum 0 wala tukda barabar running balances ki ek jodi hai.
- **Tukde ginna jodiyan ginna hai.** Har prefix ke liye, pichhle barabar prefixes ki ginti wahan khatam hone wale tukdon ki ginti hai.
- **Pehle padho, phir likho.** Padhte waqt map me current prefix nahi hona chahiye.
- **Input chhota ho tab bhi ginti badi hai.** Yahan lagbhag `n^2 / 4`.

Humne ise kaise test kiya:

- Brute force ne, har tukda check karke, har chhota test check kiya.
- `samosa` jaisi lines, jahan smooth tukde pehle letter se shuru hote hain, missing `{0: 1}` ko pakadti hain.
- Har test "store phir read" ko pakadta hai, kyunki wo jawab me `n` jod deta hai.
- `y` wali lines check karti hain ki `y` consonant hai.
- 2 · 10^5 letters tak consonant aur vowel baari baari wali line 10^10 ka jawab deti hai aur `int` jawab ko pakadti hai.
- Sirf vowels ya sirf consonants wali lines jawab 0 check karti hain.
- 2 · 10^5 letters ki lines brute force se lagbhag 2 · 10^10 kadam karwaati hain.

Aam galtiyan:

- `count[bal]` ko jawab me jodne se pehle badhana.
- Shuruaati entry `{0: 1}` bhoolna.
- Jawab ko `int` me rakhna.
- `y` ko vowel ginna.
- C++ me padhne ke liye `count[bal]` likhna, jo ginti ke liye theek hai (missing key 0 ban jaati hai) par map me keys jodta hai; `find` zyada saaf hai.
- Sliding window aazmana: tukda lamba karne par wo smooth, phir nahi, phir smooth ho sakta hai, to window hilaane ka koi niyam nahi.

Is chapter ke related problems: `longest-zero-total-stretch` (wahi barabar-prefix idea, par saari jodiyon ki jagah sabse door wali jodi), `longest-even-team-line` (`B` aur `G` ki line par wahi +1/-1 transform, sabse lamba poochte hue), aur `longest-target-stretch-signed` (0 ki jagah sum `k`).

Interview follow-ups:

- **Agar ginti ki jagah sabse lamba smooth tukda chahiye?** Har balance ka pehla index store karo aur `{0: -1}` se shuru karo, jaise `longest-zero-total-stretch` me.
- **Agar aise tukde chahiye jinme consonants se theek 1 vowel zyada ho?** Tukde ka sum 1 hona chahiye, to har letter par `count[bal]` ki jagah `count[bal - 1]` jodo.
- **Agar letters 3 tarah ke hain (maano `a`, `b`, `c`) aur saari 3 ginti barabar honi chahiye?** Ek number kaafi nahi. Map key ke roop me jodi (`a` ki ginti minus `b` ki ginti, `b` ki ginti minus `c` ki ginti) use karo.
- **Agar bahut saare sawaal "`s[x..y]` ke andar kitne smooth tukde" ka jawab dena ho?** Ye kaafi mushkil hai; isme Mo's algorithm jaisi offline techniques chahiye, jo bahut baad me aati hain.
- **Kya hash map se bach sakte hain?** Haan. Balance `-n` aur `n` ke beech hai, to `n` offset ke saath size `2n + 1` ka array kaam karta hai, jaise C solution me.

**Revision card:** vowel +1, consonant -1; running balance `bal`; map balance → prefixes ki ginti, `{0: 1}` se shuru; har letter par `total += count[bal]`, phir `count[bal] += 1`; 64-bit total; O(n).

**Jab problem "jitne ye utne wo" pooche, to ek tarah ko +1 aur doosri ko -1 bana do: barabar ginti zero sum ban jaati hai, aur zero sum 2 barabar running totals ban jaata hai jinhe map gin sakta hai.**
