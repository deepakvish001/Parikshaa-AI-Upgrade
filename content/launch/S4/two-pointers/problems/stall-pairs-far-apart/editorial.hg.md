## Samasya

**Sadak par `n` stall positions `x[1..n]` (kisi bhi order me) aur ek doori `d` di hai. Stalls ko disjoint pairs me jodo, jahan pair tabhi allowed hai jab uske 2 stalls kam se kam `d` door hon. Pairs ki sabse badi ginti print karo.**

```
Input:
10 8
12 3 9 1 15 7 4 20 10 6

Output:
4
```

Sort karne par stalls `1, 3, 4, 6, 7, 9, 10, 12, 15, 20` par khade hain. 4 pairs mumkin hain, jaise 1 ke saath 10, 3 ke saath 12, 4 ke saath 15 aur 6 ke saath 20, har ek kam se kam 8 door. 5 pairs saare 10 stalls use karte, aur wo namumkin hai, jaisa hum dekhenge.

## Samasya samjho

Turant code par mat koodo. Ye "maximum" wala problem hai, aur maximum problems me seedha greedy aksar galat hota hai, to pehle bilkul pakka kar lete hain ki poochha kya gaya hai.

- **Pairs disjoint hain.** Ek stall zyada se zyada 1 pair me hai. Kuch stalls akele reh sakte hain.
- **Pair tab allowed hai jab `|x[a] - x[b]| ≥ d`.** Kaafi door hona theek hai; bahut door jaisa kuch nahi. Theek `d` ki doori allowed hai.
- **Hum pairs ki ginti maximise karte hain**, kul doori ya kuch aur nahi. Kaunse stalls pairs me aate hain isse fark nahi padta, sirf kitne pairs.
- **Positions kisi order me nahi aatin,** aur 2 stalls same mark par khade ho sakte hain.
- **`d` 0 ho sakta hai.** Tab koi bhi 2 stalls jud sakte hain, aur jawab seedha `n / 2` hai, neeche round karke.

> **Note:** Interview me "kaise" sochne se pehle poochho ki maximise kya karna hai. "Unhe jitna achha ho sake jodo" ka matlab pairs ki ginti, pair ki sabse chhoti doori, ya dooriyon ka jod ho sakta hai. Har ek alag problem hai alag jawab ke saath.

Hal ka dhaancha, hal jaane se pehle:

```
read n, d and x[1..n] -> sort -> count the pairs with 2 pointers -> print 1 number
```

### Input ke sawaal

- Kitne stalls? **1 se 2 · 10^5 tak.** 1 stall par jawab 0 hai.
- Kaunsi positions? **0 se 10^9 tak,** sorted nahi, repeats allowed.
- Kaunsa `d`? **0 se 10^9 tak.** `x[j] - x[i]` zyada se zyada `10^9` hai, to `int` me aata hai; phir bhi hum C++ aur Java me 64-bit variables use karte hain, jiska koi kharcha nahi.
- Kya jawab hamesha zyada se zyada `n / 2` hai? **Haan:** har pair 2 stalls use karta hai.
- Kya same mark ke 2 stalls jud sakte hain? **Sirf jab `d = 0`,** kyunki unki doori 0 hai.

### Output ke sawaal

- Kya print hota hai? **1 integer, pairs ki ginti.**
- Range kya hai? **0 se `n / 2` tak, neeche round karke,** to zyada se zyada `10^5`.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch examples haath se hal karte hain.

**Example 1:** Sample 1, `d = 8`, sorted `1 3 4 6 7 9 10 12 15 20` → `4`.

**Kyun ye example?** Jawab `n / 2` nahi: 1 pair kho jaata hai, aur padhne wale ko dekhna hai kyun. Input me ye unsorted hai, to ye sort ko jaanchta hai. Aur "ends ko andar ki taraf jodo" wala idea is par fail hota hai, jaisa hum dekhenge.

**Example 2:** Sample 2, `d = 3`, `1 2 3 4 5` → `2`.

**Kyun ye example?** `n` odd hai, to 1 stall hamesha bachta hai, aur 2 pairs theek `d` door hain, jo allowed hai.

**Example 3:** Sample 3, `d = 100`, `10 20 30 40` → `0`.

**Kyun ye example?** Koi pair chalta hi nahi. Jawab 0 hai.

**Example 4:** `d = 2`, `1 3 4 5` → `2`.

**Kyun ye example?** Ye sabse chhota case hai jahan "har stall ko uske sabse kareeb allowed partner se jodo" fail hota hai: wo 1 ko 3 se jodta hai aur 4 aur 5 chhod deta hai, jo bahut paas hain. Jawab 1 ko 4 se aur 3 ko 5 se jodta hai.

Chalo pehle stall se shuru karte hain aur Example 4 haath se dekhte hain, swabhaavik greedy aazmaakar aur phir use sudhaarkar.

- Stall 1: kam se kam 2 door sabse kareeb stall 3 hai. Pair (1, 3).
- Stall 4: kam se kam 2 door sabse kareeb khaali stall 6 ya usse aage hota. Koi nahi. Akela.
- Stall 5: koi nahi. Akela.

Ye 1 pair hai. Par (1, 4) aur (3, 5) dono allowed hain: 3 aur 2 metre. To 2 pairs mumkin hain, aur nearest-partner greedy galat hai. Usne 3, ek "chhote" stall, ko pair ka door wala sira bana diya, aur phir door wale sire khatam ho gaye.

Ab Example 1 ke baare me sochte hain, `1 3 4 6 7 | 9 10 12 15 20`, `d = 8`. Kya 5 pairs ban sakte hain? 5 pairs saare 10 stalls use karte hain. Stalls `1 3 4 6 7` door wale sire nahi ho sakte, kyunki koi unse 8 metre chhota nahi, to wo 5 paas wale sire hain aur `9 10 12 15 20` 5 door wale sire. Ab dekho paas wale siron ko kya chahiye: 3 ko 11 ya zyada par partner chahiye, 4 ko 12 ya zyada, 6 ko 14 ya zyada aur 7 ko 15 ya zyada. To 3, 4, 6 aur 7 sabko `12 15 20` me se partner chahiye. 3 partners ke liye 4 stalls: namumkin. To jawab zyada se zyada 4 hai, aur `1-10, 3-12, 4-15, 6-20` dikhata hai ki 4 chalta hai.

Observations:

- **Sort karne se jawab me kuch nahi badalta,** aur isse hum "chhote" aur "bade" stalls ki baat kar sakte hain.
- **Pair me chhoti position ko paas wala sira aur badi ko door wala sira kaho.** Paas wala sira kam se kam `d` chhota hona chahiye.
- **Chhote stalls achhe paas wale sire hain, bade stalls achhe door wale sire.** Chhote stall ko door wala sira banana (jaise Example 4 me 3) use barbaad karta hai.
- **Key claim: agar `k` pairs mumkin hain, to `k` sabse chhoton ko `k` sabse badon se, order me, jodna bhi chalta hai.** `t`-th sabse chhota `k` sabse badon me se `t`-th ke saath jaata hai: `x[t]` ke saath `x[n - k + t]` (0-based).

**Key claim sahi kyun hai?** `k` pairs ka koi bhi valid set lo. Har pair me chhoti position ko paas wala sira aur badi ko door wala sira kaho. Hum set ko 2 steps me badalte hain, koi pair toote bina.

1. **Pairs ko sulajhao.** Paas wale sire `a1 ≤ a2 ≤ ... ≤ ak` aur door wale sire `b1 ≤ b2 ≤ ... ≤ bk` sort karo. Agar `a_s` `b_u` se juda hai aur `a_t` `b_v` se, jahan `s < t` par `u > v` (ek crossing), to partners badal do: `a_s` ko `b_v` se aur `a_t` ko `b_u` se jodo. Naye gaps hain `b_v - a_s ≥ b_v - a_t ≥ d` aur `b_u - a_t ≥ b_v - a_t ≥ d`, to dono pairs ab bhi allowed hain. Jab tak koi pairs cross na karein, dohraao. Ab har `t` ke liye `a_t` `b_t` se juda hai.
2. **Paas wale siron ko neeche aur door wale siron ko upar khiskao.** Saare `n` sorted stalls me `t`-th sabse chhota kabhi bhi chune gaye kinhi `k` stalls ke `t`-th sabse chhote se bada nahi hota. To sorted list ka `t`-th stall `≤ a_t` hai. Isi tarah, aakhri `k` stalls ka `t`-th `≥ b_t` hai. Unhe jodo: unka gap kam se kam `b_t - a_t ≥ d` hai. Aur kyunki `k ≤ n / 2`, pehle `k` stalls aur aakhri `k` stalls kabhi overlap nahi karte, to naye pairs disjoint hain.

To koi best jawab pehle `k` ko aakhri `k` se, order me, jodta hai. Ye classic **exchange argument** hai: koi bhi optimal jawab lo aur uske tukde badalte jao jab tak wo hamare algorithm wale jaisa na dikhe, kabhi badtar kiye bina.

Ek nateeja: paas wale sire pehle `n / 2` stalls me hain aur door wale sire aakhri `n / 2` me, kyunki `k ≤ n / 2`. Odd `n` ke liye beech wala stall kabhi nahi chahiye.

### Brute force

Sach ka brute force stalls jodne ka har tareeka aazmaata hai. Ye exponential hai: checker ke roop me 16 stalls ke liye theek (hamare tests ise use karte hain), 2 · 10^5 ke liye bekaar.

Key claim ke saath pehla polynomial hal likhna aasaan hai. Sort karo, phir har chhote stall ko, order me, pehla khaali bada stall do jo kaafi door ho:

```
sort x
h = n / 2
used = all false
count = 0
for i = 0 .. h - 1:
    for j = n - h .. n - 1:
        if not used[j] and x[j] - x[i] >= d:
            used[j] = true, count += 1, break
print count
```

Ye sahi hai: ye theek "chhote ke saath bada, order me" wali matching banata hai, jab tak pairs ban sakein.

Ye kitna dheema hai? Har chhota stall right half ko uski shuruaat se scan karta hai. Jab bahut pairs bante hain, `i`-th scan pehle `i` used stalls ke paar chalta hai: lagbhag `h^2 / 2` steps. Jab koi pair nahi banta, har scan poora right half chalta hai: `h^2`. `h = 10^5` par ye `10^10` checks hain. Hamara C++ version un tests par lagbhag 6 seconds leta hai, 1 second ki limit ke saamne.

Barbaadi kahan hai? Har scan dobara un stalls par chalta hai jo pehle ke scans use ya reject kar chuke. Reject hua bada stall kisi chhote stall `x[i]` ke bahut paas tha; wo har baad wale, bade `x[i']` ke aur bhi paas hai. To wo kabhi dobara use nahi ho sakta. Sirf aage chalne wala pointer kaafi hai.

### Optimal

Sort karo. `h = n / 2` lo. `i = 0` ko left half ki shuruaat par rakho, aur `j` ko right half `x[n - h .. n - 1]` par chalao:

```
i = 0
for j = n - h .. n - 1:
    if i < h and x[j] - x[i] >= d:
        i += 1          # pair x[i] with x[j]
    # else: skip x[j], it is too close to x[i] and to every later small stall
print i
```

Ant me `i` pairs ki ginti hai.

**Ye sahi kyun hai?** Har step par `x[i]` bina partner ka sabse chhota chhota stall hai, aur `x[j]` abhi tak na dekha gaya sabse chhota bada stall.

- Agar `x[j] - x[i] ≥ d`, to unhe jodna surakshit hai: agar `x[i]` use hota hai to use kisi bade stall se judna hi hai, aur `x[j]` sabse chhota hai jo uske liye chalta hai, to ye bade bade stalls ko bade chhote stalls ke liye chhod deta hai.
- Agar `x[j] - x[i] < d`, to `x[j]` `x[i]` ke bahut paas hai, aur har baad wala chhota stall `≥ x[i]` hai, to wo unke bhi bahut paas hai. `x[j]` bekaar hai: use chhodo.

Har step `j` khiskaata hai, aur kabhi-kabhi `i`; koi bhi kabhi peeche nahi jaata.

**Walk best ginti tak kyun pahunchta hai?** Maano `k` best jawab hai. Key claim se har `t < k` ke liye `x[t]` ke saath `x[n - k + t]` chalta hai. Hum dikhate hain ki walk chhote stall `t` ko kisi `j ≤ n - k + t` par jodta hai. `t = 0` ke liye: `j` `n - h ≤ n - k` se shuru hota hai, aur jab `j` `n - k` (ya pehle) tak pahunchta hai, `x[j]` `x[0]` se kaafi door hai, to stall 0 tab tak jud jaata hai. Agar chhota stall `t` `j_t ≤ n - k + t` par juda, to walk `j_t + 1 ≤ n - k + t + 1` se aage chalta hai, aur `x[n - k + t + 1]` `x[t + 1]` se kaafi door hai, to stall `t + 1` zyada se zyada wahan jud jaata hai. To walk kam se kam `k` pairs banata hai, aur best se zyada kabhi nahi bana sakta. Wo theek `k` banata hai.

Chalo Example 1 chalaate hain, `x = 1 3 4 6 7 | 9 10 12 15 20`, `h = 5`, `d = 8`:

| j | x[j] | i | x[i] | gap | action | pairs |
|---|---|---|---|---|---|---|
| 5 | 9 | 0 | 1 | 8 | pair (1, 9) | 1 |
| 6 | 10 | 1 | 3 | 7 | skip 10 | 1 |
| 7 | 12 | 1 | 3 | 9 | pair (3, 12) | 2 |
| 8 | 15 | 2 | 4 | 11 | pair (4, 15) | 3 |
| 9 | 20 | 3 | 6 | 14 | pair (6, 20) | 4 |

Jawab 4 hai. Walk ne 1 ko 9 se joda, 10 se nahi jaisa statement ke example me: alag pairs, same ginti. 10 chhoot gaya kyunki wo 3 se sirf 7 door hai, aur isliye 4, 6 aur 7 ke bhi bahut paas.

Example 2, `1 2 | 3 | 4 5`, `d = 3` ke saath: `h = 2`, to `j` `x[3..4] = 4 5` par chalta hai. 4 1 se judta hai (3 door), 5 2 se judta hai (3 door). Jawab 2 hai, aur 3 wala beech ka stall kabhi chhua nahi jaata.

Example 4, `1 3 | 4 5`, `d = 2` ke saath: 4 1 se judta hai, 5 3 se. Jawab 2 hai. Left half, `1 3`, paas wale sire hain, to 3 kabhi door wale sire ke roop me barbaad nahi hota.

**Pehle ek galat raasta.** Haath wale run ka nearest-partner greedy: "baayein se har khaali stall apne daayein kam se kam `d` door sabse kareeb khaali stall leta hai". Example 4 par ye 1 deta hai. **Lekin ye galat jawab hai!** Jawab 2 hai. **Seekh: jo greedy sirf current stall dekhta hai wo aisa stall khatam kar sakta hai jo kisi aur ko zyada chahiye tha. Pehle tay karo ki kaunsa stall kya role nibhaata hai (paas wale sire: chhota half; door wale sire: bada half), phir jodo.**

**Ek doosra galat raasta.** "Sabse chhote ko sabse bade se jodo, phir doosre sabse chhote ko doosre sabse bade se, andar ki taraf, aur pehle bahut paas wale pair par ruk jao." Example 1 par: `1-20` (19), `3-15` (12), `4-12` (8), `6-10` (4, bahut paas), ruko. 3 pairs. **Lekin ye galat jawab hai!** Jawab 4 hai. Andar wala pattern beech ke pairs ko sabse paas bana deta hai: `6-10` 4 door hai. "Order me" jodna, `t`-th sabse chhota badon ke `t`-th ke saath, gaps ko barabar failaata hai: `1-10, 3-12, 4-15, 6-20`. **Seekh: jab har pair ko same bar paar karna ho, to 1 pair ko sabse chauda gap aur doosre ko sabse patla mat do; 2 halves ko ek doosre ke paar khiskao.**

**Ek teesra galat raasta.** Sort karna bhoolna. Input `12 3 9 1 15 7 4 20 10 6` ko halves me baantne par "chhote" stalls `12 3 9 1 15` aur "bade" `7 4 20 10 6` milte hain, jiska koi matlab nahi. Example 1 par walk 1 print karta hai. **Lekin ye galat jawab hai!** **Seekh: halves par 2 pointers sorted order par tike hain; jab input sorted na ho, sort karna step 1 hai.**

**Complexity ke dabbe.** Poori khoj exponential hai. Dobara scan karne wala greedy `O(n^2)` hai. Sort `O(n log n)` leta hai, aur uske baad 2-pointer walk `O(n)` hai. Ek aur achha hal: **`k` par binary search.** Check "kya pehle `k` aur aakhri `k` chalte hain?" `O(k)` hai: har `t < k` ke liye `x[n - k + t] - x[t] ≥ d` test karo. Agar `k` pairs chalte hain, to `k - 1` bhi (1 pair hata do), to jawab binary search ho sakta hai: kul `O(n log n)`. 2-pointer walk sort ke baad yahi kaam 1 pass me karta hai. Example 1 par `k = 5` ka check `9 - 1`, `10 - 3`, ... compare karta hai aur `10 - 3 = 7` par fail hota hai; `k = 4` ka check `10 - 1 = 9`, `12 - 3 = 9`, `15 - 4 = 11` aur `20 - 6 = 14` compare karta hai, sab kam se kam 8, aur pass hota hai. To jawab 4 hai, walk jaisa hi, statement ke example wale pairs ke saath.

> **Note:** Ye problem graph par matching jaisa dikhta hai, jo aam taur par mushkil hai. Ye aasaan isliye banta hai kyunki points ek line par hain: sorted order aur exchange argument "best matching dhoondho" ko "2 halves ko order me jodo" me badal dete hain. Jab matching problem line par ho, pehle sorting aur pehle-`k`-ke-saath-aakhri-`k` wala idea aazmao.

## Code likho

Pehle sanity checks:

- Kya input sabse pehle sort hota hai?
- Kya `h = n / 2` integer division ke saath hai, aur kya `j` `n - h` se `n - 1` tak chalta hai?
- Kya `i` 0 se shuru hota hai aur sirf pair banne par khisakta hai?
- Kya test `x[j] - x[i] >= d` hai, `>=` ke saath (theek `d` allowed hai)?
- Kya jawab `i` hai, `j` ke steps ki ginti nahi?

**C++.**

```cpp
sort(x.begin(), x.end());
int h = n / 2;
int i = 0;
int skipped = 0;
for (int j = n - h; j < n; j++) {
    if (i < h && x[j] - x[i] >= d) {
        i++;
    } else {
        skipped++;
    }
}
cout << i << "\n";
```

`skipped` sirf isliye hai taaki walkthrough skips dikha sake; jawab ko iski zaroorat nahi. `x` ek `vector<long long>` hai, to `x[j] - x[i]` 64 bits me nikalta hai.

**Java.**

```java
Arrays.sort(x);
int h = n / 2;
int i = 0;
int skipped = 0;
for (int j = n - h; j < n; j++) {
    if (i < h && x[j] - x[i] >= d) {
        i++;
    } else {
        skipped++;
    }
}
System.out.println(i);
```

`x` ek `long[]` hai, to `Arrays.sort` primitives ko usi jagah sort karta hai. `Integer[]` ya `List<Integer>` sort karna bhi chalega, par har number ko box karta hai aur 2 · 10^5 stalls par kai guna dheema chalta hai.

**Right half ki shuruaat ke liye `n - h` kyun, `h` kyun nahi?** Even `n` ke liye dono same hain. Odd `n` ke liye `n - h = h + 1`, to beech wala stall `x[h]` chhoot jaata hai. Ye surakshit hai: zyada se zyada `h` pairs ke saath door wale sire hamesha aakhri `h` stalls ho sakte hain. `h` se shuru karna bhi sahi jawab dega, kyunki walk zyada se zyada 1 aur stall chhodega, par `n - h` idea ko theek-theek kehta hai.

**`d = 0` ka kya?** Tab sort ke baad `x[j] - x[i] ≥ 0` hamesha sach hai, to walk ka har step pair banata hai aur jawab `h = n / 2` hai. Koi special case nahi chahiye, par ye achha jhatpat test hai: agar tumhara program `d = 0` par kuch aur print kare, to loop ki seemayein galat hain. `n = 1` ke liye bhi yahi: `h = 0`, loop nahi chalta, aur jawab 0 hai.

**Input ke size ke baare me.** Sabse bade tests me 2 · 10^5 stalls hain, lagbhag 800 KB input. C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, Java `In` class. Har version me sort sabse dheema hissa hai aur kuch milliseconds leta hai.

**Ise brute force se jaancho.** Ek stress script jo 0 se 15 tak ki positions par 12 tak stalls banata hai, `d` 0 se 8 tak, aur walk ko poori pairing khoj se compare karta hai, exchange argument par bharosa karne ka sabse achha tareeka hai: ye claim ko hazaaron aise cases par jaanchta hai jo tum haath se kabhi nahi aazmaate. Ye nearest-partner greedy aur andar wala greedy kuch hi koshishon me pakad leta hai.

[[code-tabs]]

Saare 5 programs sort karke wahi walk chalaate hain. C version `qsort` aur ek comparator se sort karta hai jo `(x > y) - (x < y)` lautata hai. JavaScript version ek `Float64Array` sort karta hai, jo value se sort karta hai; saade array ka `sort()` numbers ko strings ki tarah compare karta.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Hum `j` ko right half par chalte aur `i` ko sirf pair banne par khiskte dekhte hain.

[[visual:stall-pairs-dry-run]]

4 pairs aur 1 skip: 10 wala stall 3 ke bahut paas hai, aur isliye har baad wale chhote stall ke bhi.

**Time complexity:** sort ke liye `O(n log n)` aur walk ke liye `O(n)`, to kul `O(n log n)`. `n = 2 · 10^5` ke liye ye kuch million steps hain, dobara scan wale version ke `10^10` tak ke saamne.

**Space complexity:** positions ke liye `O(n)`. Walk ko `O(1)` aur chahiye.

Dilchasp observations:

- **Exchange argument khoj ko formula me badal deta hai.** Koi bhi best pairing badtar hue bina "pehle `k` ke saath aakhri `k`, order me" me badli ja sakti hai.
- **Pehle roles, phir matching.** Chhote stalls paas wale sire hain, bade stalls door wale sire. Zyaadatar galat greedy roles ko mila dete hain.
- **Khiskao, andar mat ghusao.** Order me jodna (`x[t]` ke saath `x[n - k + t]`) saare gaps bade rakhta hai; andar ki taraf jodna (`x[t]` ke saath `x[n - 1 - t]`) beech ke gaps ko chhota kar deta hai.
- **Reject hua door wala stall hamesha ke liye reject hai.** Yahi 1 baat hai jiski wajah se `j` kabhi peeche nahi jaata.
- **"Agar `k` chalta hai, to `k - 1` chalta hai"** jawab ko binary search layak banata hai. Kai "maximum ginti" problems ki yahi shakal hai.
- **Odd `n` ke liye beech wala stall kabhi maayne nahi rakhta.** Jawab zyada se zyada `(n - 1) / 2` hai, aur paas aur door wale sire uske bina pehle aur aakhri halves me aa jaate hain.

Humne ise kaise jaancha:

- Poori pairing khoj ne har chhota test jaancha (16 stalls tak).
- `1 3 4 5` aur `d = 2` jaise chhote cases, aur 1 step door stalls ki chains, nearest-partner greedy ko pakadte hain.
- Barabar faasle wali rows aur Sample 1 ends ko andar ki taraf jodne ko pakadte hain.
- Ulte ya random order me diye inputs sort bhoolne ko pakadte hain.
- `d = 0` (har pair allowed, jawab `n / 2`) aur `d = 10^9` (sirf sadak ke 2 sire) seemayein jaanchte hain.
- 2 · 10^5 stalls jinme koi pair nahi, aur jinme bahut pairs, dobara scan wale loop ko pakadte hain.

Aam galtiyan:

- Sort karna bhoolna.
- Har stall ko uske sabse kareeb allowed partner se jodna.
- Ends ko andar ki taraf jodna aur pehli failure par rukna.
- Doori ke liye `>=` ki jagah `>` use karna.
- Har chhote stall ke liye right half ka scan dobara shuru karna.

Is chapter ke related problems: `boats-of-two` (sum limit wale pairs, dono ends se pointers), `pair-difference-count` (exact farak wale pairs, ek disha me chalte pointers) aur `count-pairs-in-range-sum` (sum range me pairs ginna).

Interview follow-ups:

- **Agar pairs kam se kam ki jagah zyada se zyada `d` door hone chahiye?** Tab padosi best hain: sort karo aur baayein se greedily `x[t]` ko `x[t + 1]` se jodo jab wo kaafi paas hon, warna ek stall chhodo.
- **Agar pairs bhi print karne hon?** Pair banne par `(x[i], x[j])` note karo. Agar stall numbers chahiye, to positions ke saath asli indexes rakho.
- **Agar har stall ka weight ho aur tumhe pairs me sabse zyada weight chahiye?** Saada dhaancha toot jaata hai; ye weighted matching problem ban jaata hai aur alag tareeka maangta hai, aksar sorted order par dynamic programming.
- **Agar sadak gol ho?** Dooriyan ghoomti hain, aur pehle-`k`-ke-saath-aakhri-`k` wala claim waise hi nahi tikta. Limits poochho; chhote `n` ke liye har rotation ko cut point ki tarah aazmao.
- **Agar kai committees alag `d` ke saath poochhein?** Ek baar sort karo. Tab har sawaal `O(n)` ka 1 walk hai, ya `O(k)` check ke saath `k` par binary search. Agar sawaal bahut hain, to dhyaan do ki `d` badhne par jawab sirf girta hai, to sawaalon ko `d` se sort karna madad karta hai.
- **Agar 3 stalls ke groups chahiye, har 2 kam se kam `d` door?** Sort karo, aur `k` groups ko pehle `k`, beech ke `k` aur aakhri `k` ko order me jodkar test karo; `k` par binary search.

**Revision card:** sort karo; koi best jawab pehle `k` ko aakhri `k` se order me jodta hai; `i` pehle half par chalta hai, `j` `x[n - n/2 .. n - 1]` par; jab `x[j] - x[i] ≥ d` ho to jodo aur `i` khiskao, warna `j` chhodo; jawab `i`; `O(n log n)`.

**Jab pairs ek line par hon, pehle har stall ko role do, chhote paas aur bade door, aur phir 2 groups ko order me aise 2 pointers se jodo jo kabhi peeche nahi jaate.**
