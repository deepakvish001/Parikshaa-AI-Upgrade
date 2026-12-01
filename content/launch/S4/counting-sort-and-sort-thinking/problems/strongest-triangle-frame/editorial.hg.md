## Samasya

**`n` sticks ki lengths aur `q` customers diye hain, customer `k` sirf zyada se zyada `x[k]` lambi sticks use kar sakta hai. Har customer ke liye 3 alag sticks se bane, area 0 se zyada wale triangle ka sabse bada perimeter print karo, ya 0 agar aisa koi nahi hai.**

```
Input:
6 4
13 2 6 20 3 5
12 5 20 1

Output:
14
0
14
0
```

Sort karne par sticks `2 3 5 6 13 20` hain. Limit 12 `2 3 5 6` ko andar aane deti hai, aur `3 5 6` ek frame hai kyunki `3 + 5 = 8 > 6`: perimeter 14. Limit 5 `2 3 5` ko andar laati hai, aur `2 + 3 = 5` flat lait jaata hai: 0. Limit 20 har stick ko andar laati hai, par 2 nayi sticks kisi ke saath behtar frame nahi banati, to phir se 14. Limit 1 kuch andar nahi laati: 0.

## Samasya samjho

Turant code par mat koodo. Chhota statement bhi 3 alag ideas chhupa sakta hai, aur har ek ka apna jaal hai. To chalo inhe alag karte hain.

- **Frame ka rule.** Lengths `p ≤ r ≤ s` wali 3 sticks area 0 se zyada wala triangle **theek tab banati hain jab `p + r > s`**. Baaki 2 checks, `p + s > r` aur `r + s > p`, apne aap sahi hote hain jab `s` sabse lambi ho. Jab `p + r = s`, to 3 sticks 1 line me flat lait jaati hain: wo frame nahi hai. **`>` strict hai, aur ye zaroori hai.**
- **Lakshya.** Saare frames me se wo jiska **perimeter sabse bada** hai, `p + r + s`. Sabse zyada frames nahi, sabse lambi ek side nahi: total.
- **Limit.** Customer `k` sirf **zyada se zyada** `x[k]` lambi sticks leta hai. Theek `x[k]` lambi stick fit hoti hai. Har customer phir se saari `n` sticks me se chunta hai, kyunki koi sticks le kar nahi jaata.

**1 check kaafi kyun hai?** Triangle me har side baaki 2 ke jod se chhoti honi chahiye. `p ≤ r ≤ s` ke saath, side `p` ka check `r + s > p` hai, aur ye hamesha sahi hai, kyunki `s ≥ p` aur `r ≥ 1`. Side `r` ka check `p + s > r` hai, ye bhi hamesha sahi, kyunki `s ≥ r` aur `p ≥ 1`. Sirf sabse lambi side ka check fail ho sakta hai. To jab 3 sticks sorted order me hon, 1 comparison sab tay kar deta hai. Is problem me sorting ka ye pehla tohfa hai: ye batata hai ki 3 checks me se asli kaunsa hai. Sort se pehle hume saare 3 chahiye hote.

Customer ka jawab sirf is par tika hai ki **kaunsi sticks fit hoti hain**. Input me sticks ke order ka koi matlab nahi, aur customers ka order sirf output lines ke order ke liye maayne rakhta hai.

> **Note:** Interview me ek bhi line likhne se pehle triangle ka rule bol kar sunao aur poochho "kya flat triangle ginta hai?". Is tarah ke problem par aadhe galat jawab `>` ki jagah `>=` se aate hain, aur baaki aadhe na poochhne se.

Hal ka dhaancha, hal jaane se pehle:

```
read n, q, the sticks and the limits -> prepare something -> answer each customer fast -> print q lines in input order
```

### Input ke sawaal

- Kitni sticks? **1 se 10^5 tak.** 3 se kam sticks ho to koi frame hota hi nahi.
- Kitne customers? **1 se 10^5 tak.**
- Stick kitni lambi? **1 se 10^9 mm tak.** Kabhi 0 nahi, kabhi negative nahi.
- Kya 2 sticks ki length same ho sakti hai? **Haan.** Wo phir bhi 2 alag sticks hain, to `7 7 7` ek theek frame hai.
- Kya 2 customers ki limit same ho sakti hai? **Haan.** Har ek ko apni line milti hai, same jawab ke saath.
- Kya sticks ya limits sorted hain? **Nahi.** Koi bhi order.

### Output ke sawaal

- Kitni lines? **Theek `q`, us order me jisme customers input me aate hain.**
- Agar koi frame kaam na kare? Us customer ke liye **0 print karo**.
- Jawab kitna bada ho sakta hai? `10^9` ki 3 sticks `3 · 10^9` deti hain. Sabse bada 32-bit `int` `2,147,483,647` hai, lagbhag `2.1 · 10^9`. **To perimeter ko 64 bits chahiye:** C++ me `long long`, Java me `long`. Check `p + r > s` bhi 2 lengths jodta hai, `2 · 10^9` tak, jo pehle hi `int` ki had ke paar hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch customers ka jawab haath se nikaalte hain.

**Example 1:** Sample 1, sticks `13 2 6 20 3 5`, limits `12 5 20 1` → `14 0 14 0`.

**Kyun ye example?** Isme ek flat triple hai (`2 3 5`), ek customer jise koi stick dikhti hi nahi (limit 1), ek limit jo kisi stick ki length nahi (12), aur ek customer (limit 20) jiski 3 sabse lambi sticks fail hoti hain jabki 3 chhoti wali kaam karti hain. Is problem ke zyaadatar jaal in 6 numbers me baithe hain.

**Example 2:** sticks `1000000000 999999999 1000000000`, limits `1000000000 999999999` → `2999999999 0`.

**Kyun ye example?** Sabse chhota input jo 32-bit `int` ko tod deta hai. `int` me `10^9 + 999999999` bhi ghoom kar negative number ban jaata hai, to check fail hota hai aur program 0 print karta hai.

**Example 3:** sticks `5 5 5 1 1`, limits `1 5 3` → `0 15 0`.

**Kyun ye example?** Barabar lengths. `5 5 5` ek theek frame hai, aur chhoti sticks madad nahi karti: `1 + 1 > 5` galat hai, aur `1 + 5 > 5` sirf `1 5 5` deta hai jiska perimeter 11 hai. Ye ye bhi dikhata hai ki 2 customers ka jawab same ho sakta hai, alag kaaranon se.

**Example 4:** sticks `1 2 3 5 8`, limit `8` → `0`.

**Kyun ye example?** Har sorted padosi triple flat lait jaata hai: `1 + 2 = 3`, `2 + 3 = 5`, `3 + 5 = 8`. Jo bhi hal `>=` use karta hai wo yahan 16 print karta hai. Ye Fibonacci pattern hai, aur hum ise neeche phir milenge.

Chalo shuru se shuru karte hain aur Example 1 haath se hal karte hain, dheere aur imaandari se. Pehle sticks sort karo: `2 3 5 6 13 20`.

**Customer 1, limit 12.** Fit hone wali sticks `2 3 5 6` hain. Inme se har 3 aazmao, sides sorted order me:

- `2 3 5`: `2 + 3 = 5`, `> 5` nahi. Flat, frame nahi.
- `2 3 6`: `5 > 6`? Nahi.
- `2 5 6`: `7 > 6`. Haan, perimeter 13.
- `3 5 6`: `8 > 6`. Haan, perimeter 14.

Best 14 hai.

**Customer 2, limit 5.** Sirf `2 3 5` fit hoti hain, aur wo flat lait jaati hain. Jawab 0 hai.

**Customer 3, limit 20.** Saari 6 sticks fit hoti hain. 20 triples hain. Jinme 20 sabse lambi side hai unhe baaki sticks se `p + r > 20` chahiye, aur 20 ke neeche ka sabse achha pair `6 + 13 = 19` hai. Kaafi nahi. 13 sabse lambi side ho to sabse achha pair `5 + 6 = 11 < 13` hai. 6 sabse lambi side ho to `3 + 5 = 8 > 6` kaam karta hai: 14. To jawab phir se 14 hai.

**Customer 4, limit 1.** Koi stick fit nahi hoti. Jawab 0 hai.

Dhyaan do humne customer 3 ko kaise check kiya. Humne saare 20 triples nahi aazmaaye. Sabse lambi side ke har chunaav ke liye humne sirf **uske neeche ki 2 sabse lambi sticks** aazmaayi, aur wahin ruk gaye. Ye shortcut hi poora problem hai, to chalo pakka karte hain ki ye sahi hai.

Observations:

- **Sabse lambi side `s = a[i]` fix karo (sorted).** Baaki 2 sides uske neeche ki sticks `a[0..i-1]` se aati hain. `p + r > s` paar karne ke liye hum `p + r` jitna ho sake utna bada chahte hain, aur sabse bade perimeter ke liye bhi `p + r` jitna ho sake utna bada chahte hain. Dono ichchhaayein ek hi pair ki taraf ishaara karti hain: **`a[i]` ke neeche ki 2 sabse badi sticks, jo `a[i - 2]` aur `a[i - 1]` hain**.
- **To agar `a[i - 2] + a[i - 1] > a[i]` fail ho, to aisa koi frame hi nahi jiski sabse lambi side `a[i]` ho.** Neeche ka koi bhi doosra pair zyada se zyada utna hi bada hai. Aur agar ye sahi ho, to `a[i - 2] + a[i - 1] + a[i]` us sabse lambi side wala best frame hai.
- **Padosi perimeters `i` ke saath badhte hain.** `a[i - 2] + a[i - 1] + a[i]` 3 values ka jod hai jinme se koi bhi `i` badhne par chhoti nahi hoti. To valid padosi triples me se, sabse bade `i` wale ka perimeter sabse bada hai.
- **`x` ke neeche fit hone wali sticks sorted list ka ek prefix hain.** Agar `a[j] ≤ x`, to `a[j]` se pehle ki har stick bhi `≤ x` hai. To har customer poochhta hai: "pehli `m` sorted sticks me, aakhri valid padosi triple kaunsa hai?"
- **Badi limit sirf sticks jodti hai.** Bade `x` ka prefix chhote `x` ke prefix ko apne andar rakhta hai, to `x` badhne par jawab kabhi neeche nahi jaata.

Inke saath problem ban jaata hai **pehle sort karo, phir sirf padosiyon ko dekho**, theek wahi chaal jiska lesson ne vaada kiya tha.

**Pehle ek galat raasta.** "Sabse bada frame sabse badi sticks use karega", to har customer ke liye fit hone wali 3 sabse lambi sticks lo, unhe check karo, aur fail ho to 0 print karo. Example 1 ke customer 3 (limit 20) par 3 sabse lambi `6 13 20` hain, aur `6 + 13 = 19 < 20`. Program 0 print karta hai. **Lekin ye galat jawab hai!** Jawab 14 hai, `3 5 6` se. Bahut lambi stick bekaar ho sakti hai: uske saath jodne layak koi itna lamba nahi. **Seekh: jab top candidate fail ho, 1 stick neeche utro aur phir aazmao. Check padosiyon ka hai, aur shayad kai padosiyon tak neeche chalna pade.**

**Doosra galat raasta.** Kisi ko triangle ka rule `p + r ≥ s` yaad hai. Example 4 par triple `3 5 8` paas ho jaata hai aur program 16 print karta hai. **Lekin ye galat jawab hai!** `3 + 5 = 8` ka matlab hai 3 sticks 1 line par hain, area 0: frame nahi. **Seekh: rule strict sign ke saath likho, aur ek test rakho jisme best padosi triple theek flat ho.**

**Teesra galat raasta.** Koi sab kuch `int` me likhta hai, kyunki `≤ 10^9` ki 1 length fit hoti hai. Example 2 par check `10^9 + 999999999` nikaalta hai, jo 32-bit `int` me ghoom kar negative ban jaata hai, check fail hota hai, aur program 0 print karta hai. **Lekin ye galat jawab hai!** **Seekh: jab aisi values jodo jo har ek `10^9` ke paas ho, to jod ko 64 bits chahiye, comparison me bhi.**

### Brute force

Seedha tareeka story ke peeche chalta hai: har customer ke liye fit hone wali sticks ikattha karo aur unme best frame dhoondho.

```
for each customer (limit x):
    s = the sticks with length <= x, sorted
    best = 0
    for i = len(s) - 1 down to 2:
        if s[i - 2] + s[i - 1] > s[i]:
            best = s[i - 2] + s[i - 1] + s[i]
            stop
    print best
```

Ye pehle se padosi wala idea use karta hai, aur upar se scan karne ki wajah se pehle valid triple par ruk jaata hai. Ye sahi hai. Hamara checker (`brute.py`) aur bhi seedha hai: wo fit hone wali har 3 sticks aazmaata hai, jo har customer par O(m^3) hai aur sirf chhote tests ke liye theek hai.

Sort wala version kitna dheema hai? Har customer `n` tak sticks copy karta hai aur unhe sort karta hai: lagbhag `n log n` steps. `n = q = 10^5` ke liye ye `10^5 · 10^5 · 17 ≈ 1.7 · 10^11` steps hain. C++ version hamare sabse bade tests par 1 second ki limit ke saamne 10 seconds se zyada chalta hai.

Barbaadi kahan hai? Har customer **wahi sticks** phir se sort karta hai, aur **wahi padosi triples** phir se check karta hai. Sorted order customer par bilkul depend nahi karta. Sirf "list me kitna upar jaana hai" badalta hai.

### Optimal

Saajha kaam ek baar karo.

**Step 1: sticks sort karo.** Ab har customer ki sticks ek prefix `a[0..m-1]` hain, jahan `m` un sticks ki ginti hai jo `≤ x` hain.

**Step 2: customers ko limit se sort karo, aur yaad rakho kaun kaun hai.** Har customer ko pair `(x, index)` ki tarah rakho. Pairs sort karne ke baad hum customers se sabse chhoti limit se sabse badi tak milte hain, aur index batata hai ki har jawab kis output line ka hai. Ye lesson ki `(value, index)` trick hai.

**Step 3: sticks par 1 pointer upar chalao.** `j` rakho, ab tak li gayi sticks ki ginti, aur `best`, unme sabse bada valid perimeter. Sorted order me har customer ke liye, jab tak `a[j] ≤ x`, stick `a[j]` lo: agar `j ≥ 2` aur `a[j - 2] + a[j - 1] > a[j]`, to `best = a[j - 2] + a[j - 1] + a[j]` set karo. Phir `j` ko 1 badhao. Jab aur sticks fit na hon, `best` is customer ka jawab hai: use `ans[index]` par store karo.

```
sort a
sort the pairs (x, index)
j = 0, best = 0
for each (x, index) in sorted order:
    while j < n and a[j] <= x:
        if j >= 2 and a[j - 2] + a[j - 1] > a[j]:
            best = a[j - 2] + a[j - 1] + a[j]
        j += 1
    ans[index] = best
print ans[0..q-1], 1 per line
```

Hum maximum lene ki jagah `best` ko seedha overwrite kyun kar sakte hain? Teesre observation ki wajah se: padosi perimeters `j` ke saath badhte hain, to naya valid triple kabhi purane se chhota nahi hota. `max(best, ...)` lena bhi sahi hota aur kuch kharch nahi karta; overwrite karna bas us observation ko zor se bolta hai.

Chalo Example 1 chalaate hain. Sorted sticks `2 3 5 6 13 20`. Sorted customers: (limit, index) ki tarah `(1, 3) (5, 1) (12, 0) (20, 2)`.

| customer | limit | li gayi sticks | naya check hua triple | best | store hua jawab |
|---|---|---|---|---|---|
| 4 | 1 | koi nahi | - | 0 | ans[3] = 0 |
| 2 | 5 | 2, 3, 5 | 2 3 5: 5 > 5? nahi | 0 | ans[1] = 0 |
| 1 | 12 | 6 | 3 5 6: 8 > 6, haan | 14 | ans[0] = 14 |
| 3 | 20 | 13, 20 | 5 6 13: nahi; 6 13 20: nahi | 14 | ans[2] = 14 |

Input order me print: `14 0 14 0`. Har stick ek baar li gayi, har padosi triple ek baar check hua, aur sort ke baad har customer O(1) ka pada.

**C++.**

```cpp
sort(a.begin(), a.end());
vector<pair<long long, int>> qs(q);   // (limit, customer index)
for (int k = 0; k < q; k++) {
    cin >> qs[k].first;
    qs[k].second = k;
}
sort(qs.begin(), qs.end());
long long best = 0;
int j = 0;
for (auto &[x, k] : qs) {
    while (j < n && a[j] <= x) {
        if (j >= 2 && a[j - 2] + a[j - 1] > a[j]) best = a[j - 2] + a[j - 1] + a[j];
        j++;
    }
    ans[k] = best;
}
```

`a` ek `vector<long long>` hai, to `a[j - 2] + a[j - 1]` 64 bits me nikalta hai. Pairs pehle limit se sort hote hain, aur barabar limits index se, jo yahan maayne nahi rakhta kyunki barabar limits ko barabar jawab milte hain.

**Java.**

```java
Arrays.sort(a);
long[] qs = new long[q];
for (int k = 0; k < q; k++) qs[k] = in.nextLong() * q + k;   // limit * q + index
Arrays.sort(qs);
long best = 0;
int j = 0;
for (long code : qs) {
    long x = code / q;
    int k = (int) (code % q);
    while (j < n && a[j] <= x) {
        if (j >= 2 && a[j - 2] + a[j - 1] > a[j]) best = a[j - 2] + a[j - 1] + a[j];
        j++;
    }
    ans[k] = best;
}
```

Java me koi aasan pair type nahi hai, aur `Integer[]` ya objects ko comparator se sort karna boxing ki wajah se dheema hai. To hum har customer ko 1 `long` me pack karte hain: `limit * q + index`. Kyunki `index < q`, in numbers ko sort karna pehle limit se aur phir index se sort karta hai, aur `code / q` aur `code % q` unhe khol dete hain. Sabse bada code lagbhag `10^9 · 10^5 = 10^14` hai, `long` ki had lagbhag `9.2 · 10^18` se bahut neeche.

**Ye sahi kyun hai?** Limit `x` wala koi bhi customer lo, aur `m` ko `≤ x` wali sticks ki ginti maano. Jab hum uska jawab store karte hain, `j = m` hai, to humne theek sticks `a[0..m-1]` li hain. Is prefix ke andar har frame ki koi sabse lambi side `a[i]` hai jahan `i < m`, aur pehle 2 observations se uska perimeter zyada se zyada `i` par wale padosi triple jitna hai, jo valid hai. Humne `i < m` wala har padosi triple check kiya, aur `best` unme sabse bada valid rakhta hai. To `best` har frame ke perimeter jitna ya usse bada hai, aur wo khud ek asli frame hai. Agar koi padosi triple valid nahi, to koi frame nahi hai, aur `best` abhi bhi 0 hai.

**Ek hairaani: invalid stretches chhote hote hain.** Maano `i`, `i + 1`, `i + 2`, ... par padosi triples sab fail hote hain. Tab `a[i] ≥ a[i - 1] + a[i - 2]`, `a[i + 1] ≥ a[i] + a[i - 1]`, aur aage: lengths kam se kam Fibonacci numbers jitni tezi se badhti hain. Fibonacci numbers lagbhag 45 terms ke baad `10^9` paar kar jaate hain. To `≤ 10^9` lengths ke saath, **lagaataar zyada se zyada lagbhag 45 padosi triples fail ho sakte hain**. Isse ek doosra tez hal milta hai: har customer ke liye binary search se `m` dhoondho aur `m - 1` se neeche chalo jab tak koi triple kaam na kare, zyada se zyada lagbhag 45 steps. Hum sweep use karte hain kyunki use sirf sorting chahiye, par interview me Fibonacci wali bound batana achhi baat hai.

**Complexity ke dabbe.** Brute force O(q · n log n) hai. Kya behtar ho sakta hai? O(n log n + q log q) ka matlab hai "ek baar sort, phir har item par O(1)", aur sweep yahi hai. Aam taur par hum sticks sort karne se nahi bach sakte, kyunki jawab unke length wale order par tika hai, aur `n + q` numbers padhna waise bhi O(n + q) hai.

## Code likho

Agar observations aur table saaf hain, to code chhota hai. Pehle sanity checks:

- Kya walk se pehle sticks sabse chhoti se sabse lambi tak sort hain?
- Kya har customer apna original index rakhta hai, taaki jawab input order me niklein?
- Kya loop ki shart `a[j] <= x` hai, taaki theek `x` lambi stick fit ho?
- Kya triangle check `a[j - 2] + a[j - 1] > a[j]` hai, strict, aur sirf jab `j >= 2`?
- Kya lengths, check ka jod aur `best` sab 64-bit hain?
- Kya `best` customers ke beech bana rehta hai, har ek ke liye 0 par reset nahi hota?
- Kya output 1 string me banta hai aur ek baar print hota hai?

**Input size ke baare me.** Sabse bade tests me `10^5` sticks aur `10^5` customers hain, lagbhag 800 KB input aur 500 KB output. Isliye C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, Java chhoti `In` class, aur dono print karne se pehle output ikattha karte hain.

**Brute force ke saath test karo.** Ek chhota loop jo 10 tak sticks aur 10 tak lengths ke random tests banata hai, tez code aur seedha "har 3 aazmao" checker chalata hai, aur pehle fark par ruk jaata hai, yahan zyaadatar bugs seconds me pakad leta hai. Chhoti lengths ke saath `2 3 5` jaise flat triples aksar aate hain, to `>=` turant pakda jaata hai, aur "sirf 3 sabse lambi" shortcut bhi. Ye `int` overflow nahi pakdega, kyunki chhoti lengths chhote jod deti hain: uske liye jaan boojh kar `10^9` ke paas ki lengths wala test chahiye, isliye hidden tests me aise kai hain.

[[code-tabs]]

C++ aur Java code line dar line milte hain: sticks padho aur sort karo, customers ko unke indexes ke saath padho aur sort karo, 1 pointer chalao, har jawab uske index par store karo, print karo. Python version customer indexes ko `key=lambda k: xs[k]` se sort karta hai, jo barabar limits ko input order me rakhta hai. C version har customer ko Java ki tarah ek `long long` me pack karta hai aur `qsort` use karta hai. JavaScript me har length aur perimeter `2^53` se neeche hai, to saade numbers exact hain, aur `Float64Array` bina comparator ke number value se sort hota hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Hum dekhte hain ki pointer ek ek karke sticks leta hai, aur har customer current best padhta hai.

[[visual:tempo-frame-dry-run]]

Customers limit ke order 1, 5, 12, 20 me aate hain. Sticks 2, 3 aur 5 limit 5 ke liye judti hain aur flat lait jaati hain, stick 6 limit 12 ke liye judti hai aur `3 5 6` se 14 banati hai, aur sticks 13 aur 20 limit 20 ke liye judti hain bina behtar frame banaye. Jawab apni original lines par jaate hain: `14 0 14 0`.

**Time complexity:** sticks sort karne me O(n log n), customers sort karne me O(q log q), aur walk me O(n + q), kyunki pointer sirf aage badhta hai. Kul O(n log n + q log q). `n = q = 10^5` ke liye ye kuch million steps hain, har customer par dobara sort ke lagbhag `1.7 · 10^11` ke saamne.

**Space complexity:** sorted sticks, customer pairs aur jawabon ke liye O(n + q).

Dilchasp observations:

- **Sorting ne "koi bhi 3 sticks" ko "3 padosi" bana diya.** Bina sort ke, kisi stick ke best partners kahin bhi ho sakte the. Sort ke baad wo theek uske neeche ki 2 sticks hain.
- **Sorted list par "zyada se zyada x" wali limit ek prefix hai.** Isliye 1 aage chalne wala pointer har customer ki seva karta hai.
- **Sawaalon ko sort karna bhi sorting hai.** Jawabon ko positions chahiye thi, to humne `(x, index)` pairs sort kiye. Yahi chaal kai "har query ka jawab do" problems ko offline hal karti hai.
- **Best top par nahi hota.** Kuch bahut lambi sticks list ka top rok sakti hain, aur jawab neeche se aata hai.
- **Fail hone wale stretches Fibonacci jaisi badhat maangte hain.** Jab lengths `≤ 10^9` hon, to ye unhe lagbhag 45 tak seemit karta hai.

**Agar limits sorted na hoti to?** Sweep sirf isliye kaam karta hai kyunki pointer kabhi peeche nahi jaata. Agar hum customers ko input order me answer karte, to badi limit ke baad aayi chhoti limit ke liye pointer ko phir neeche jaana padta, aur `best` ek aisa frame rakhta jo ab fit nahi hota. Customers ko sort karna hi "sirf jodo, kabhi mat hatao" ko sach banata hai. Jab sawaalon ka order badla na ja sake, to binary search ke saath prefix table `best[m]` raasta hai.

Humne kaise test kiya:

- Brute force, jo har 3 sticks aazmaata hai, ne saare chhote tests check kiye.
- Flat padosi triples (`1 2 3 5 8`, aur random `p, r, p + r` groups) `>=` ko pakadte hain.
- Kuch lambi sticks jo bahut si chhoti sticks ke upar chain ki tarah badhti hain "sirf 3 sabse lambi" ko pakadti hain.
- `10^9` ke paas ki lengths, theek `2147483649` ka frame aur `3 · 10^9` ke frames `int` ko pakadte hain.
- Kisi stick ki length ke barabar limits, aur 1 upar ya 1 neeche, `<=` ki jagah `<` ko pakadti hain.
- `10^5` sticks aur `10^5` customers jinki limits har stick ko andar aane deti hain, har customer par dobara sort ko pakadte hain.

Aam galtiyan:

- `p + r >= s` check karna aur flat triples ginna.
- Fit hone wali sirf 3 sabse lambi sticks aazmaana.
- Lengths, check ke jod, ya perimeter ke liye `int` use karna.
- Jawab input order ki jagah sorted-limit order me print karna.
- Har customer ke liye `best` reset karna, ya pointer ko peeche le jaana.

Is chapter ke related problems: `unique-jersey-increments` (sort, phir ek running value har element ka faisla karti hai), `meeting-point-on-road` (sort, phir median position sawaal ka jawab deti hai) aur `k-lightest-parcels-positions` (`(value, index)` sort jab jawab ko positions chahiye).

Interview follow-ups:

- **Agar customers na hon, bas "saari sticks se sabse bada frame"?** Sort karo, aur padosi triples upar se neeche scan karo; pehla valid jawab hai. O(n log n).
- **Agar customers online aayein, 1 ek baar, aur agla padhne se pehle har ek ka jawab dena ho?** Har prefix length `m` ke liye `best[m]` pehle se nikaalo, phir har customer ke liye binary search (`upper_bound`) se `m` dhoondho. Har ek O(log n).
- **Agar frame ki 4 sides honi chahiye?** Polygon theek tab banta hai jab sabse lambi side baaki sabke jod se chhoti ho, to sabse lambi side `a[i]` wala best quadrilateral theek uske neeche ki 3 sticks use karta hai. Wahi padosi idea kaam karta hai.
- **Agar customer ko frame me kam se kam `y` ki ek side bhi chahiye?** Tab sabse lambi side `a[i] ≥ y` hai, to sirf wo triples ginte hain jinka `i` pehli `≥ y` stick se shuru ho. Fibonacci bound ke saath tum phir bhi jaldi jawab de sakte ho.
- **Agar har customer sticks le jaaye?** Tab customers ka order maayne rakhta hai aur problem ek simulation ban jaata hai jise deletion support karne wala sorted structure chahiye, jaise balanced tree.

**Revision card:** sticks sort karo; `a[i]` sabse lambi side ho to sirf `a[i - 2] + a[i - 1] > a[i]` maayne rakhta hai (strict); `x` ke neeche ki sticks ek prefix hain; customers ko `(x, index)` ki tarah sort karo, 1 pointer chalao, `best` rakho; 64-bit; O(n log n + q log q).

**Jab 3 ka chunaav aisa lage ki har triple chahiye, pehle sort karo aur poochho kaunse padosi best partners ho sakte hain.**
