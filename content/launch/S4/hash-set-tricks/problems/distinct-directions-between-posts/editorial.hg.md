## Samasya

**`n` points diye hain (repeats allowed); alag jagah wale points ke har jode se guzarti line socho. In lines ki kitni alag dishaayein hain, wo print karo, jahan parallel lines ek disha share karti hain.**

```
Input:
4
0 0
2 2
3 1
1 -1

Output:
4
```

6 jode dishaayein `(1, 1)`, `(3, 1)`, `(1, -1)`, `(1, -1)`, `(1, 3)` aur `(1, 1)` dete hain. Jode `(0, 0)-(2, 2)` aur `(3, 1)-(1, -1)` parallel hain, aur `(0, 0)-(1, -1)` aur `(2, 2)-(3, 1)` bhi. To 4 alag dishaayein hain.

## Samasya samjho

Chalo pehle shabdon ko exact karte hain.

- **Taar 2 khambhon ko jodta hai** jo alag points par hain, aur unse guzarti line par padta hai.
- **Uski disha** wo hai jiski clamp ko parwaah hai. Taar ko bagal me khiskaana uski disha nahi badalta, aur uski length bhi nahi. 2 parallel taaron ki 1 disha hai.
- **Taar par koi teer nahi.** A se B ka taar wahi taar hai jo B se A ka. To A se B ka vector `(dx, dy)` aur B se A ka vector `(-dx, -dy)` 1 disha gine jaane chahiye.
- **1 point par 2 khambhe kuch nahi dete.** Ek akele point se fixed disha wali koi line nahi guzarti, to aisa joda chhod diya jaata hai.

To task ye hai: har joda dekho, use uski **disha ke naam** me badlo, aur gino kitne alag naam aate hain. Alag naam ginna hash set ka kaam hai.

Sample 1 ki tasveer madad karti hai. 4 khambhe `(0, 0)`, `(2, 2)`, `(3, 1)` aur `(1, -1)` ek parallelogram ke kone hain: `(0, 0)` se `(2, 2)` chalo, phir `(3, 1)`, phir `(1, -1)` aur waapas. Parallelogram ki aamne-saamne ki bhujaayein parallel hoti hain, to uski 4 bhujaayein sirf 2 dishaayein deti hain, `(1, 1)` aur `(1, -1)`. 2 diagonals, `(0, 0)-(3, 1)` aur `(2, 2)-(1, -1)`, 2 aur jodte hain. 4 yahin se aata hai, aur ye ye bhi dikhata hai ki sign kyun maayne rakhta hai: shape ke chaaron taraf chalte hue, 2 aamne-saamne ki bhujaayein ulti dishaon me chali jaati hain.

Kitne jode hain? `n = 1500` khambhon ke saath, `n · (n - 1) / 2 = 1500 · 1499 / 2 = 1,124,250` jode. Ye lagbhag ek million hai, aur computer ke liye million aasaan hai agar har joda kuch simple steps le. To yahan har joda dekhna theek hai. Asli sawaal **naam** hai: wo 2 jodon ke liye theek tab barabar hona chahiye jab wo parallel hon.

> **Note:** Ye classic "normalise, phir hash" pattern hai. Mushkil kabhi hashing nahi hoti; mushkil aisa normal form chunna hai jo theek tab barabar ho jab cheezein barabar hon. Apna sochne ka samay normal form par lagao.

Hal ka dhaancha, hal jaane se pehle:

```
read n posts -> for every pair, build the name of its direction -> put the name in a hash set -> print the size of the set
```

### Input ke sawaal

- Kitne khambhe? **1 se 1500 tak.** To zyada se zyada 1,124,250 jode.
- Coordinates kitne bade? **-10^9 se 10^9 tak.** Ek difference `10^9 - (-10^9) = 2 · 10^9` jitna bada ho sakta hai.
- Kya 2 khambhe 1 point par khade ho sakte hain? **Haan.** Aisa joda koi disha nahi deta.
- Kya kuch sorted hai? **Nahi.**

### Output ke sawaal

- Kya print hota hai? **1 integer, alag dishaon ki ginti.**
- Ye kitna chhota ho sakta hai? **0,** jab 1 khambha ho ya har khambha same point par ho. Agar kam se kam 2 khambhe alag hain, to ye kam se kam 1 hai.
- Kitna bada ho sakta hai? **Zyada se zyada 1,124,250,** jab koi 2 jode parallel na hon. Ye `int` me aata hai.
- Kya types maayne rakhte hain? **Haan.** `2 · 10^9` ka difference 32-bit `int` me aata hai (jo `2,147,483,647` tak rakhta hai), par bas kinaare par. 2 aise numbers se bani koi bhi key ya product ko 64 bits chahiye.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch cases haath se karte hain.

**Example 1:** Sample 1, khambhe `(0, 0)`, `(2, 2)`, `(3, 1)`, `(1, -1)` → `4`.

**Kyun ye example?** Isme parallel taaron ke 2 jode hain, aur unme se ek me 2 vectors ulti taraf ishaara karte hain: `(0, 0)` se `(2, 2)` aur `(3, 1)` se `(1, -1)` tak `(-2, -2)`. Isme aise vectors bhi hain jinhe gcd chahiye, jaise `(2, 2)`. Sign rule ke bina wala hal 5 ginta hai.

**Example 2:** `(5, 5), (5, 5), (5, 8), (1, 5)` → `3`.

**Kyun ye example?** 2 khambhe same point par khade hain, to 1 jode ka vector `(0, 0)` hai. Jo hal uske gcd se divide karta hai wo 0 se divide karta hai aur crash hota hai. Wahi 2 khambhe dishaon `(0, 1)` aur `(1, 0)` ko bhi do-do baar laate hain, jinhe set ko ek baar ginna hai.

**Example 3:** `(0, 0), (2, 4), (-1, -2), (5, 10)` → `1`.

**Kyun ye example?** Saare 4 khambhe 1 line par hain. 6 vectors `(2, 4)`, `(-1, -2)`, `(5, 10)`, `(-3, -6)`, `(3, 6)` aur `(6, 12)` hain. Har ek `(1, 2)` ya `(-1, -2)` me reduce hota hai, aur sign rule sab ko `(1, 2)` bana deta hai. Jawab 1 hai.

**Example 4:** `(0, 0), (0, 5), (0, -7)` → `1`.

**Kyun ye example?** Har taar vertical hai, to `dx = 0`. Vectors `(0, 5)`, `(0, -7)` aur `(0, -12)` hain. gcd ke baad wo `(0, 1)`, `(0, -1)` aur `(0, -1)` hain. Jo sign rule sirf `dx` dekhta hai ("`dx` ko positive banao") wo yahan kuch nahi karta, aur 2 ginta hai. Rule ko ye bhi batana chahiye ki `dx = 0` par kya karna hai.

Chalo Example 1 haath se chalate hain. Har jode `i < j` ke liye `(dx, dy) = (x[j] - x[i], y[j] - y[i])` lo, `g = gcd(|dx|, |dy|)` se divide karo, aur phir sign theek karo:

| pair | vector | g | reduced | sign-fixed |
|---|---|---|---|---|
| (0, 0)-(2, 2) | (2, 2) | 2 | (1, 1) | (1, 1) |
| (0, 0)-(3, 1) | (3, 1) | 1 | (3, 1) | (3, 1) |
| (0, 0)-(1, -1) | (1, -1) | 1 | (1, -1) | (1, -1) |
| (2, 2)-(3, 1) | (1, -1) | 1 | (1, -1) | (1, -1) |
| (2, 2)-(1, -1) | (-1, -3) | 1 | (-1, -3) | (1, 3) |
| (3, 1)-(1, -1) | (-2, -2) | 2 | (-1, -1) | (1, 1) |

Aakhri column me 4 alag jode hain: `(1, 1)`, `(3, 1)`, `(1, -1)` aur `(1, 3)`.

Ab Example 2, jahan jaal zero vector hai. Khambhe `(5, 5)`, `(5, 5)`, `(5, 8)` aur `(1, 5)` hain:

- `(5, 5)-(5, 5)`: vector `(0, 0)`, `g = 0`. Chhod do: koi taar nahi.
- `(5, 5)-(5, 8)`: vector `(0, 3)`, `g = 3`, reduced `(0, 1)`. Naya.
- `(5, 5)-(1, 5)`: vector `(-4, 0)`, `g = 4`, reduced `(-1, 0)`, sign-fixed `(1, 0)`. Naya.
- Doosra `(5, 5)` `(5, 8)` aur `(1, 5)` ke saath: phir se `(0, 1)` aur `(1, 0)`. Pehle se hain.
- `(5, 8)-(1, 5)`: vector `(-4, -3)`, `g = 1`, sign-fixed `(4, 3)`. Naya.

3 alag dishaayein. Pehli line ka chhodna optional nahi: uske bina agla step 0 se divide karta hai.

Observations:

- **gcd length hataata hai.** `(2, 2)` aur `(1, 1)` 1 disha hain. gcd se divide karna line ke saath sabse chhota poore-number wala vector deta hai, aur wo har us parallel vector ke liye same hai jo usi taraf ishaara karta hai.
- **Sign rule teer hataata hai.** gcd ke baad bhi `(1, 1)` aur `(-1, -1)` alag hain. Ek fixed rule 2 me se 1 chunta hai: `dx` ko positive banao, aur jab `dx = 0`, to `dy` ko positive banao.
- **`(0, 0)` ka gcd 0 hai.** Yahi theek 1 point par 2 khambhon wala case hai. Ise kisi bhi division se pehle chhodna hai.
- **2 alag dishaon ko hamesha 2 alag naam milte hain**, aur 2 parallel jodon ko hamesha same naam. To alag naamon ki ginti jawab hai.

**Pehle ek galat mod.** Disha ka jaldi wala naam slope `dy / dx` ek `double` me hai. Isme sign rule nahi chahiye (`(1, 2)` aur `(-1, -2)` dono ka slope 2 hai), aur vertical taaron ko ek special value milti hai. Samples par ye chalta hai. **Par ye galat jawab deta hai!** Khambhe `(0, 0)`, `(1000000000, 999999999)` aur `(999999999, 999999998)` lo. `(0, 0)` se 2 taaron ke slopes `0.999999999` aur `0.999999998999...` hain, jo lagbhag `10^-18` se alag hain. `double` lagbhag 16 significant digits rakhta hai, to dono same number ban jaate hain, aur 2 dishaayein ek baar gini jaati hain. **Seekh: jo key cheezon ko exact alag bataaye, wo exact integers se bani honi chahiye. gcd wala form exact hai; `double` slope nahi.**

**Doosra galat mod.** Pichhli problem, searchlight, ne gcd use kiya aur **koi** sign rule nahi, kyunki ray ki ek taraf hoti hai. Wo code yahan copy karne se `(1, 1)` aur `(-1, -1)` 2 dishaayein gini jaati hain, aur Sample 1 5 deta hai. **Par ye galat jawab deta hai!** Taar ki koi taraf nahi. **Seekh: key likhne se pehle tay karo ki vector ke 2 rukh ek hi cheez hain ya nahi. Rays: nahi. Lines aur taar: haan.**

### Brute force

Seedha tareeka koi key nahi banata: ab tak mili har disha ke liye 1 namoona vector wali list rakho. Har jode ke liye uske vector ko list ke har vector se cross product se compare karo. Agar koi parallel nahi, to wo nayi disha hai; use jodo.

```
dirs = empty list
for every pair i < j with different points:
    v = (dx, dy)
    if v is parallel to no vector in dirs (cross product != 0 for all):
        add v to dirs
print size of dirs
```

`(a, b)` aur `(c, d)` ka cross product `a · d - b · c` hai, aur ye theek tab 0 hai jab 2 vectors parallel hon, kisi bhi rukh me. To isme na gcd chahiye na sign rule, aur ye saaf taur par sahi hai. `2 · 10^9` tak ke kachche differences ke saath har product `4 · 10^18` tak hai aur 2 products ka difference `8 · 10^18` tak, jo signed 64-bit integer me bas aata hai.

Kitna dheema hai? `P = 1,124,250` tak jode hain, aur list lagbhag utni hi dishaon tak badh sakti hai (random khambhe lagbhag har jode ko nayi disha banaate hain). Har joda list scan karta hai, to kul lagbhag `P² / 2` hai, karib `6 · 10^11` comparisons. `10^9` per second par ye 10 minute hai. 50 khambhon ke liye ye theek hai, jahan `P = 1225`.

Barbaadi kahan hai? Har joda list scan karke poochhta hai "kya ye disha dekhi hai?". Yahi sawaal hash set O(1) me jawab deta hai, **agar** disha ka aisa naam ho jo theek tab barabar ho jab dishaayein barabar hon. To kaam wo naam banana hai.

### Optimal

Har jode `i < j` ke liye:

1. `dx = x[j] - x[i]`, `dy = y[j] - y[i]`.
2. `g = gcd(|dx|, |dy|)`. Agar `g = 0`, khambhe 1 point par hain: joda chhod do.
3. `dx /= g`, `dy /= g`.
4. Agar `dx < 0`, ya `dx == 0` aur `dy < 0`, to dono ka sign ulto.
5. `(dx, dy)` ko hash set me daalo.

Jawab set ka size hai.

**Step 4 2 rukhon me se theek 1 kyun chunta hai?** Reduced vector `(dx, dy)` ke 2 rukh `(dx, dy)` aur `(-dx, -dy)` hain. Agar `dx ≠ 0`, to unme se theek 1 ka `dx` positive hai, aur rule wahi rakhta hai. Agar `dx = 0`, to `dy ≠ 0` (kyunki vector `(0, 0)` nahi), to theek 1 ka `dy` positive hai, aur rule wahi rakhta hai. Dono haalat me 2 rukh same joda ban jaate hain, aur 2 gair-parallel vectors alag hi rehte hain.

**Key pack karna.** Step 4 ke baad `dx` `0..2 · 10^9` me hai aur `dy` `-2 · 10^9..2 · 10^9` me. `dy` ko `OFF = 2 · 10^9` se `0..4 · 10^9` me khiskao, aur base `W = 4 · 10^9 + 1` lo:

```
key = dx * W + (dy + OFF)
```

Sabse badi key `2 · 10^9 · (4 · 10^9 + 1) + 4 · 10^9` hai, lagbhag `8.000000006 · 10^18`, jo 64-bit limit `9.22 · 10^18` se abhi bhi neeche hai. Ye tight hai, to ek baar kaagaz par check karo. Products 64 bits me hone chahiye: Java me `long W` ke saath `dx * W` theek hai, par `int dx` ke saath `dx * 1000000007` ek **int** multiplication hai jo `long` me rakhe jaane se pehle wrap ho jaata hai. Wo bug compile hota hai, chhote tests paas karta hai aur bade tests par chupchaap alag dishaon ko mila deta hai.

Chalo Sample 1 ki 1 key par packing check karte hain. Disha `(1, -1)` banti hai `1 · 4000000001 + (-1 + 2000000000) = 4000000001 + 1999999999 = 6000000000`. Disha `(1, 1)` banti hai `4000000001 + 2000000001 = 6000000002`. 2 keys alag hain, jaisa hona chahiye, aur `dx = 1` wali har key `4000000001` aur `8000000001` ke beech hai, to wo `dx = 0` ya `dx = 2` wali key se nahi takra sakti. Yahi base ka kaam hai: `dx` ki har value ka `W` keys ka apna block hai.

Limit par ye kitna kaam hai? `1,124,250` jode, har ek me 2 subtractions, 1 gcd (`2 · 10^9` tak ke numbers ke liye `%` ke zyada se zyada lagbhag 45 rounds, aksar bahut kam), 2 divisions, 1 comparison aur 1 insert. Ye kuch crore simple steps hain: C++ aur Java me ek second se kaafi kam, aur Python me lagbhag 1 second, 3 second ki limit ke saamne.

**C++.**

```cpp
const long long OFF = 2000000000LL, W = 4000000001LL;
vector<long long> keys;
for (int i = 0; i < n; i++) {
    for (int j = i + 1; j < n; j++) {
        long long dx = x[j] - x[i], dy = y[j] - y[i];
        long long g = std::gcd(llabs(dx), llabs(dy));
        if (g == 0) continue;
        dx /= g;
        dy /= g;
        if (dx < 0 || (dx == 0 && dy < 0)) {
            dx = -dx;
            dy = -dy;
        }
        keys.push_back(dx * W + (dy + OFF));
    }
}
sort(keys.begin(), keys.end());
long long different = unique(keys.begin(), keys.end()) - keys.begin();
```

Ruko, hashing ke chapter me vector aur sort? Haan, jaan-boojhkar. C++ code ne pehle `unordered_set<long long>` use kiya tha, aur wo sahi tha: hamari machine par sabse bade test par lagbhag 0.45 seconds. Par lagbhag ek million keys ke saath `unordered_set` me har insert ek node allocate karta hai aur memory me idhar-udhar koodta hai. Keys ko 1 vector me daalna, use sort karna aur `unique` se alag values ginna wahi kaam lagbhag 0.26 seconds me karta hai, kam memory ke saath (har key ke 8 bytes, lagbhag 40 ki jagah). **Ye lesson ka "jab sorting hashing ko harati hai" wala case hai: saari keys pehle se pata hain, aur sirf alag keys ki ginti chahiye.** Dono versions kul milakar O(n² log C) hain; fark constant ka hai.

**Java.**

```java
final long OFF = 2000000000L, W = 4000000001L;
HashSet<Long> seen = new HashSet<>(n * n + 16);
for (int i = 0; i < n; i++) {
    for (int j = i + 1; j < n; j++) {
        long dx = x[j] - x[i], dy = y[j] - y[i];
        long g = gcdAbs(dx, dy);
        if (g == 0) continue;
        dx /= g;
        dy /= g;
        if (dx < 0 || (dx == 0 && dy < 0)) {
            dx = -dx;
            dy = -dy;
        }
        seen.add(dx * W + (dy + OFF));
    }
}
System.out.println(seen.size());
```

Coordinates `long` me rakhe hain, to har difference aur har product shuru se 64-bit hai. `gcdAbs` pehle absolute values leta hai, jaise searchlight problem me, to `g` kabhi negative nahi. `HashSet` ko lagbhag `n²` (2.25 million) ki initial capacity dena rehashing se bachata hai jab wo ek million entries tak badhta hai. Ek million boxed `Long` keys aur table milkar lagbhag 70 MB lete hain, 256 MB ke kaafi andar, aur poora run lagbhag aadha second leta hai.

**Ye sahi kyun hai?** 2 jode theek tab parallel hain jab unke vectors ek doosre ke multiples hon, positive ya negative. gcd step ek disha ke saare positive multiples ko 1 coprime vector par le jaata hai, aur sign step 2 rukhon ko unme se 1 par. To parallel jodon ko same key milti hai, gair-parallel jodon ko alag keys (packing 1-to-1 hai), aur same points wale jode chhod diye jaate hain. Alag keys ki ginti alag dishaon ki ginti hai.

## Code likho

Pehle sanity checks:

- Kya `g = 0` par joda chhoda jaata hai, kisi bhi division se **pehle**?
- Kya gcd absolute values ka liya gaya hai?
- Kya sign rule `dx = 0` sambhaalta hai (tab `dy` dekho)?
- Kya har difference, product aur key 64-bit hai?
- Kya packing base `dy + OFF` ki range se bada hai, aur kya sabse badi key `9.22 · 10^18` se neeche aati hai?
- Kya har joda ek baar dekha jaata hai (`j > i`)? Dono order dekhna sign rule ki wajah se phir bhi sahi hai, par kaam double karta hai.

**Input size ke baare me.** Zyada se zyada 1500 lines, lagbhag 33 KB, to padhna sasta hai. Kaam million jodon me hai: inner loop simple rakho, har jode par koi allocation nahi.

**Brute force ke saath test karo.** 10 tak random khambhe aur `-3..3` me coordinates wala stress test missing sign rule, missing `dx = 0` case aur same points par crash lagbhag turant pakad leta hai, kyunki chhote grids parallel aur dohraaye jodon se bhare hote hain. Ye `double` slope bug ya `int` key product bug nahi pakadta, kyunki dono ko `10^9` ke paas coordinates chahiye; hidden tests me `10^9` ke paas `t` ke liye `(t, t - 1)` par khambhe hain, aur khet ke konon ke paas khambhe.

[[code-tabs]]

Python version tuples ka `set` use karta hai, aur Java `HashSet<Long>`. C++ aur C versions packed keys jama karke unhe sort karte hain. JavaScript numbers sirf `2^53` tak exact hain, lagbhag `9 · 10^15`, to packed key fit nahi hoti; par sign rule ke baad `dx` aur `dy` dono 32-bit int me aate hain, to JavaScript version jodon ka ek chhota hash set 2 `Int32Array` columns me linear probing ke saath rakhta hai.

Python version par ek note. Uska inner loop ek million se zyada baar chalta hai, to chhoti cheezein ginti hain. Wo coordinates ko ek baar 2 saadi lists me padhta hai, inner loop se pehle `xs[i]` aur `ys[i]` ko local naamon `xi` aur `yi` me rakhta hai, aur `seen.add` ko local naam `add` me rakhta hai, jo har jode par ek lookup bachata hai. `math.gcd` negative inputs ke liye bhi non-negative value lautaata hai, to wahan `abs` nahi chahiye. Inke saath sabse bada test lagbhag 1 second me chalta hai, 3 second ki limit ke aadhe se kam.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain aur dekhte hain 6 me se har joda apni reduced, sign-fixed disha me badalta hai, aur set badhta hai.

[[visual:wire-directions-dry-run]]

Set 1, 2, 3, 3, 4 aur 4 dishaon tak pahunchta hai. Jawab 4 hai.

**Time complexity:** lagbhag `n² / 2` jodon ke liye O(n² log C), har ek me `C = 2 · 10^9` tak ke numbers ka 1 gcd, plus har hash insert par average O(1) (ya sort ke liye O(n² log n)). `n = 1500` ke liye ye lagbhag `1.1 · 10^6` gcds aur inserts hain, C++ aur Java me second ka ek hissa aur Python me lagbhag 1 second. Brute force ko lagbhag `6 · 10^11` comparisons chahiye.

**Space complexity:** 1,124,250 tak keys ke set ke liye O(n²).

Dilchasp observations:

- **Normal form = gcd + sign.** gcd length hataata hai; sign rule rukh hataata hai. Har ek alag faisla hai, aur is problem ko dono chahiye.
- **0 vector special case hai.** Uska gcd 0 hai, aur uske baad har formula toot-ta hai. Ise pehle chhodo.
- **`dx = 0` doosra special case hai.** Sirf `dx` par sign rule vertical lines ke liye kuch nahi karta.
- **Million keys par constants maayne rakhne lagte hain.** Hashing aur sorting dono kaafi tez hain, par jab saari keys pehle se pata hon to flat array ko sort karna node wale hash set ko harata hai.
- **Saare jode 1500 par theek, 10^5 par na-mumkin.** Jodon par wahi loop million steps se 5 billion par pahunchta hai. Limit `n ≤ 1500` problem ka ye kehna hai ki O(n²) ummeed hai.
- **Pehle exactness.** `double` slopes sirf bade, lagbhag parallel inputs par fail hote hain, to chhote numbers wale tests unhe kabhi nahi pakadte.

Humne kaise test kiya:

- Brute force ne, exact cross products ke saath, har chhota test check kiya.
- Har sample aur zyaadatar random tests missing sign rule ko pakadte hain.
- Sirf vertical aur sirf horizontal khambhe us sign rule ko pakadte hain jo `dx = 0` ko andekha karta hai.
- Dohraaye points (1 point par 2, aur kuch bheed wale points) zero gcd se division ko pakadte hain.
- Khet ke konon ke paas khambhe `int` key product ko pakadte hain.
- `10^9` ke paas `t` ke saath `(t, t - 1)` par khambhe `double` slope ko pakadte hain.
- 1500 random khambhe, lagbhag ek million alag dishaon ke saath, list wale brute force ko pakadte hain.
- 1 line par saare khambhe 1 dete hain; 1 point par saare khambhe 0 dete hain; random khambhe sabse bada jawab dete hain, 1,124,250.

Aam galtiyan:

- Koi sign rule nahi, to har disha do baar gini jaati hai.
- Aisa sign rule jo sirf `dx` dekhta hai.
- `(0, 0)` ke gcd se divide karna.
- Key ko `int` multiplication se banana, ya `dy` ki range se chhote base se.
- `double` slopes ya angles use karna.

Is chapter ke related problems: `most-stalls-in-one-line-of-sight` (1 fixed point se rays, jahan sign **rakhna** hai), `four-corner-plots` (point keys ke set ke saath ek aur saare-jodon wala loop) aur `distinct-cells-on-walk` (grid cells ke liye pair key).

Interview follow-ups:

- **Agar 1 line par sabse zyada khambhe chahiye?** Har khambhe ko anchor banao, baad ke saare khambhon tak normalised dishaayein hash map me gino, aur anchor ki dohraayi copies sabse achhi ginti me jodo. Ye bhi O(n² log C) hai.
- **Agar `n` `10^5` ho?** `5 · 10^9` jode hain, list karne ke liye bahut zyada. Tab sawaal badalna padega, jaise "1 fixed khambhe wale jodon me dishaayein gino", ya input me koi dhaancha chahiye.
- **Agar coordinates 10^18 tak jaayein?** Differences tab `2 · 10^18` tak pahunchte hain, jo 64 bits me abhi bhi aata hai, par packed key nahi. Uski jagah pair key use karo: C++ `set` ya `map` me `pair<long long, long long>`, Java me `record`, Python me tuple.
- **Agar khambhe 1-1 karke aayein aur har ek ke baad ginti print karni ho?** Naya khambha apne se pehle ke `k` khambhon ke saath `k` naye jode banata hai. Wo `k` keys usi set me daalo aur uska size print karo. Har aamad O(k log C) leti hai, aur sab milkar pehle jitna hi O(n² log C).
- **Agar khambhe 3D me hon?** `(dx, dy, dz)` ko saare 3 ke gcd se normalise karo, aur sign pehle nonzero coordinate se theek karo. Idea wahi hai.
- **Agar har disha ke liye batana ho ki kitne jodon ki wo disha hai?** Set ki jagah key se ginti wala hash map lo.

**Revision card:** har jode ke liye `(dx, dy)` ko `gcd(|dx|, |dy|)` se divide karo; `g = 0` chhodo; sign rule: `dx < 0`, ya `dx = 0` aur `dy < 0` → ulto; alag keys hash set (ya sort) se gino; 64-bit key `dx · (4 · 10^9 + 1) + (dy + 2 · 10^9)`; O(n² log C).

**Alag dishaayein ginne ke liye har vector ko 1 exact naam do: gcd nikaalkar uski length bhulao, 1 sign rule se uska teer bhulao, aur set ko naam ginne do.**
