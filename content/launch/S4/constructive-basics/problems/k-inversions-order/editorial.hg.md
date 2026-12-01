## Samasya

**Har race ke liye `n` aur `k` milte hain. 1 se `n` tak ke numbers ki koi bhi line print karo, har number ek baar, jisme theek `k` pairs out of order hon (bada number chhote ke left me khada ho). Agar aisi line nahi hai, to -1 print karo.**

```
Input:
4
5 5
4 0
3 4
6 12

Output:
5 2 1 3 4
1 2 3 4
-1
6 5 4 1 2 3
```

`5 2 1 3 4` me 5 khada hai 2, 1, 3 aur 4 se pehle (4 pairs) aur 2 khada hai 1 se pehle (1 pair): 5 pairs. `1 2 3 4` me ek bhi pair nahi. 3 students zyada se zyada 3 pairs bana sakte hain, isliye 4 namumkin hai. `6 5 4 1 2 3` me `5 + 4 + 3 = 12` pairs hain.

## Samasya samjho

Ye ek **construction** problem hai. Humse ginti karne ya input me chhupi cheez dhoondhne ko nahi kaha gaya. Input har race me sirf 2 numbers hai, aur humein ek aisa jawab **banana** hai jisme ek property ho. Bahut se jawab sahi ho sakte hain, aur koi bhi sahi jawab accept hota hai.

Out-of-order pair ko textbooks **inversion** kehti hain: positions `i < j` jahan `p[i] > p[j]`. Kahani ek achhi baat jodti hai: 2 padosiyon ka 1 swap inversion count ko theek 1 se badalta hai. Agar 2 padosi order me the, to swap 1 inversion banata hai; agar out of order the, to 1 hatata hai. Koi aur pair nahi badalta, kyunki baaki har student dono ke saath wahi left/right rishta rakhta hai. To `k` inversions wali line ko sort karne me theek `k` swaps lagte hain, aur isiliye Mr. Saxena pairs ki baat karte hain.

> **Note:** Sample output **ek** sahi jawab hai, **wahi ek** sahi jawab nahi. `3 1` ke liye sample `2 1 3` print karta hai, par `1 3 2` me bhi theek 1 inversion hai aur wo bhi accept hota hai. Ek checker program jo bhi tum print karo uske inversions ginta hai. Sample ke numbers copy karne ke liye apna code kabhi mat modo.

Hal ka dhaancha, hal jaane se pehle:

```
read t -> for each race: read n, k -> decide -1 or build a line -> print it
```

### Input ke sawaal

- Kitni races? **1 se 10^4 tak.**
- `n` kitna bada? **1 se 10^5 tak,** aur saare `n` ka jod zyada se zyada 10^5 hai.
- `k` kitna bada? **0 se 10^10 tak.** Ye `2^31 - 1 = 2147483647` se zyada hai, to `k` ko 64 bits chahiye: C++ me `long long`, Java me `long`.
- Kya `k` 0 ho sakta hai? **Haan.** Sorted line chalti hai.
- Kya `n` 1 ho sakta hai? **Haan.** Tab sirf `k = 0` chalta hai.

### Output ke sawaal

- Har race me kitne numbers? **Theek `n`, ya akela number -1.**
- Kya ye sample se match hona chahiye? **Nahi.** Theek `k` inversions wali koi bhi line accept hoti hai.
- Output kitna bada? Kul milake 10^5 numbers tak, har ek 6 digits tak, lagbhag 600 KB. Use 1 string me banao aur ek baar print karo.

Ab hum task jaante hain. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Construction problems ka is chapter ka pehla niyam: **chhote cases haath se hal karo aur pattern dhoondho.** Chalo 3 students ki har line uske inversion count ke saath likhte hain.

| line | inversions |
|---|---|
| 1 2 3 | 0 |
| 1 3 2 | 1 |
| 2 1 3 | 1 |
| 2 3 1 | 2 |
| 3 1 2 | 2 |
| 3 2 1 | 3 |

0 se 3 tak har count aata hai, aur 3 se upar kuch nahi. 3 students me positions ke kul 3 pairs hain, to 3 chhat hai.

**Example 1:** `5 5` → `5 2 1 3 4` (bahut se jawabon me se ek).

**Kyun ye example?** Ye "beech" ka count hai. 5 na 0 hai na maximum 10, to jawab na sorted hai na ulta, aur humein sochna padta hai ki kaise milaayein.

**Example 2:** `3 4` → `-1`.

**Kyun ye example?** Ye namumkin case hai. 3 students me positions ke sirf 3 pairs hain, aur ek pair zyada se zyada ek baar gina ja sakta hai, to 4 pahunch se bahar hai. Yahi invariant -1 ko saabit karta hai.

**Example 3:** `5 10` → `5 4 3 2 1`.

**Kyun ye example?** `k` theek maximum `5 · 4 / 2 = 10` hai. Ye **pahunch me** hai: ulti line me har pair out of order hai. Jo solution kehta hai "`k` maximum tak pahunche to -1" wo yahan fail hota hai, to seema `k > n(n - 1)/2` hai, `≥` nahi.

**Example 4:** `8 3` → `4 1 2 3 5 6 7 8`.

**Kyun ye example?** Bahut students ke saath chhota `k`: kisi bade number ko hilne ki zaroorat nahi. Bas 1 number, 4, 3 chhote numbers ke aage aa jaata hai.

Chhote cases se observations:

- **Chhat.** `n` ki line me positions ke `n(n - 1)/2` pairs hain. Har pair ya to order me hai ya nahi. To count zyada se zyada `n(n - 1)/2` hai, aur ulti line `n, n - 1, ..., 1` us tak pahunchti hai. **Agar `k > n(n - 1)/2`, to -1 print karo.** Ye akela namumkin case hai, jaise hum saabit karenge.
- **Pehla number bahut kuch tay karta hai.** `5 2 1 3 4` me aage wala 5 4 pairs banata hai, apne baad ke har number ke saath ek. `4 1 2 3 5 6 7 8` me aage wala 4 3 pairs banata hai, 1, 2, 3 ke saath. Aage khada number theek utne pairs banata hai jitne **chhote numbers uske baad** hain.
- **Wo count peeche ke order par nirbhar nahi.** Aage wala 5 4 pairs banata hai chahe baaki `1 2 3 4` ho ya `4 3 2 1`. Phir baaki ko apne pairs ke liye alag se jamaaya ja sakta hai.

Aakhri observation hal ka dil hai. Chalo ise theek se kehte hain. Maan lo free numbers `m` numbers ka koi set hain, aur hum unme se `j`-th sabse chhote ko agli jagah rakhte hain. Tab wo apne baad rakhe numbers ke saath theek `j - 1` inversions banata hai, kyunki theek `j - 1` free numbers chhote hain aur sab baad me aate hain. Baad me hum kuch bhi karein, ye `j - 1` pairs nahi badal sakte. To **har jagah 0 se `m - 1` tak kitne bhi inversions kharch kar sakti hai**, aur jagahein ek doosre se alag hain.

**Pehle ek galat mod.** Ek lubhaane wala plan: "jab tak zyada na ho jaaye, sabse bade numbers aage rakho, phir baaki order me print karo". `5 5` par: aage wala 5 4 kharch karta hai (1 bacha). Aage 4 3 kharch karta, bahut zyada, to ruko aur `1 2 3 4` print karo. Line `5 1 2 3 4` me sirf 4 inversions hain. **Par ye galat jawab deta hai!** Hum ruk gaye jabki 1 inversion abhi chahiye tha, aur sorted poonchh kuch kharch nahi karti. **Seekh: jo greedy rukta hai use bacha hua bhi kharch karna padta hai. Jis jagah hum rukte hain wo 0 se `m - 1` tak kuch bhi kharch kar sakti hai, sirf 0 ya `m - 1` nahi.** Wahan 2 rakhna (`1 2 3 4` me 2nd sabse chhota) theek 1 kharch karta hai: `5 2 1 3 4`.

**Ek doosra galat mod.** Koi sample `6 5 4 1 2 3` dekhta hai aur tay karta hai ki jawab hamesha "ek ulta block, phir ek sorted block" hai. `5 5` ke liye aisi koi line nahi: ulte blocks sirf counts `0, 4, 7, 9, 10` dete hain (aage ke blocks `5`, `5 4`, `5 4 3`, ...), to 5 chhoot jaata hai. **Seekh: 1 sample se andaaza lagaya pattern bas andaaza hai. Bharosa karne se pehle use har chhote case par jaancho.** Hamara final jawab hai "ek ulta block, 1 pivot number, phir ek sorted block", aur pivot hi khaali jagah bharta hai.

### Brute force

Sabse seedha sahi idea: har line try karo.

```
for each order p of 1..n:
    count the pairs i < j with p[i] > p[j]
    if the count is k: print p and stop
print -1
```

Ye sahi hai kyunki ye har mumkin line dekhta hai. Par `n!` lines hain: `n = 8` ke liye 40320, aur `n = 20` ke liye pehle hi lagbhag `2.4 · 10^18`. `n = 10^5` ke liye ye bekaar hai. Har ginti bhi `O(n^2)` ki hai. Hamara brute force isse `n` 7 tak chhote tests par tez solution jaanchne ke liye use karta hai.

Ek kam bewakoof dheema idea bhi hai, aur kahani yahi sujhaati hai. Sorted line se shuru karo, jisme 0 inversions hain. Order me khade 2 padosiyon ka har swap theek 1 inversion jodta hai. To aise `k` swaps karo:

```
p = 1 2 ... n
repeat k times:
    find neighbours p[j] < p[j + 1] and swap them
```

Aise padosi tab tak milte hain jab tak line poori ulti na ho jaaye, jo sirf `n(n - 1)/2` swaps ke baad hota hai, to pahunch wale `k` ke liye ye kabhi atakta nahi. Ye sahi hai, par kam se kam `k` steps karta hai, aur `k` lagbhag `5 · 10^9` ho sakta hai. Agar ye har pair dhoondhne ke liye left se scan kare, to aur bhi bura. C++ me ye hamare bade tests par 1 second limit ke saamne 10 seconds se zyada chalta hai.

Barbaadi kahan hai? Har swap 1 number ko 1 kadam hilaata hai. Par hum pehle se jaante hain ki har number ko kahan pahunchna hai: number ko seedha uski jagah rakh kar hum 1 move me `m - 1` tak inversions kharch kar sakte hain.

### Optimal

Line left se right banao. 2 cheezein rakho:

- `m`: kitne numbers abhi free hain. Hum dekhenge ki free numbers hamesha theek `1, 2, ..., m` hote hain.
- `rest`: abhi kitne inversions chahiye.

Shuru me `m = n` aur `rest = k`. Phir:

1. **Jab tak `rest ≥ m - 1`:** `m`, sabse bada free number, agli jagah rakho. Ye baaki `m - 1` free numbers se bada hai, to `m - 1` inversions kharch karta hai. `rest = rest - (m - 1)` aur `m = m - 1` karo. Free numbers ab phir `1..m` hain.
2. **Jab `rest < m - 1`:** agli jagah `rest + 1` rakho. Ye `1..m` me `(rest + 1)`-th sabse chhota hai, to theek `rest` chhote free numbers uske baad aate hain: ye theek `rest` kharch karta hai, aur `rest` 0 ho jaata hai.
3. **Phir baaki free numbers badhte order me.** Sorted block ke andar koi inversion nahi.

To har jawab ka aakaar ye hai:

```
n, n - 1, ..., m + 1, rest + 1, then 1..m without rest + 1 in increasing order
```

Chalo Example 1 chalaate hain, `n = 5`, `k = 5`:

| step | m | rest pehle | rakha | kharch | rest baad |
|---|---|---|---|---|---|
| big | 5 | 5 | 5 | 4 | 1 |
| pivot | 4 | 1 | 2 | 1 | 0 |
| tail | | | 1 3 4 | 0 | 0 |

Line `5 2 1 3 4` hai. Aur `n = 6`, `k = 12`: 6 5 kharch karta hai (7 bache), 5 4 kharch karta hai (3 bache), 4 3 kharch karta hai (0 bache). Ab `m = 3` aur `rest = 0 < 2`, to pivot `0 + 1 = 1` hai, phir `2 3`. Line `6 5 4 1 2 3` hai, sample jaisi.

Aur `n = 5`, `k = 10`: 5, 4, 3, 2 kharch karte hain 4, 3, 2, 1 (0 bache). Ab `m = 1` aur `rest = 0 ≥ m - 1 = 0`, to loop 1 ko bhi rakh deta hai. Line `5 4 3 2 1` hai. `m = 1` par loop ki condition `rest ≥ m - 1` ban jaati hai `rest ≥ 0`, jo hamesha sach hai, to jab sab theek kharch ho gaya ho, aakhri number hamesha loop rakhta hai; phir `m = 0` aur koi pivot nahi.

Aur `n = 4`, `k = 0`: turant `rest = 0 < 3`, to pivot 1 hai aur poonchh `2 3 4`. Sorted line.

**Ye sahi kyun hai?** Humein 2 baatein dikhani hain: har rakha number free hai (to output 1 se `n` ki asli line hai), aur kul theek `k` hai.

- **Invariant `rest ≤ m(m - 1)/2`.** Shuru me ye `k ≤ n(n - 1)/2` hai, jo sach hai kyunki warna humne -1 print kiya hota. Step 1 me `rest ≥ m - 1` hai, aur uske baad `rest - (m - 1) ≤ m(m - 1)/2 - (m - 1) = (m - 1)(m - 2)/2`, jo `m - 1` ke liye wahi invariant hai. To ye har step par sach rehta hai.
- **Pivot free hai.** Step 2 me `rest < m - 1`, to `rest + 1 ≤ m - 1 < m`, aur `rest + 1 ≥ 1`. To `rest + 1` `1..m` me se ek hai.
- **Ginti.** Step 1 me rakha har number theek `m - 1` kharch karta hai, pivot theek `rest`, aur poonchh 0. Ye wo inversions hain jinke pair ka left number abhi rakha ja raha hai, to har inversion theek ek baar gina jaata hai, apne left sire se. Kharch ki gayi raashiyan jud kar `k` banti hain.
- **Loop `rest > 0` ke saath numbers khatam nahi kar sakta.** Agar `m` `rest > 0` ke saath 0 tak pahunchta, to invariant kehta `rest ≤ 0`. To jab loop `m = 0` par khatam hota hai, `rest` 0 hota hai.

Ye -1 rule ko doosri taraf se bhi saabit karta hai: 0 se `n(n - 1)/2` tak har `k` pahunch me hai, to -1 **theek tab** print hota hai jab `k > n(n - 1)/2`.

> **Note:** "Jab tak afford kar sako, sabse bada pehle" ek sire se chalne wala classic greedy hai. Ye yahan chalta hai kyunki ek jagah 0 se `m - 1` tak **koi bhi** raashi kharch kar sakti hai, to bacha hua hamesha 1 aur jagah me khatam ho jaata hai. Jab har step ki raashiyon me khaali jagah ho, aisa greedy fail ho sakta hai.

**Doosre sire se ek aur construction.** Sorted line se shuru karo aur sabse bada `L` dhoondho jisme `L(L - 1)/2 ≤ k`. Pehle `L` numbers ulte karo: `L, L - 1, ..., 1, L + 1, ..., n` me theek `L(L - 1)/2` inversions hain. Bacha hua `d = k - L(L - 1)/2` `L` se kam hai, kyunki `L(L + 1)/2 > k`. Ab number `L + 1` lo aur use left khiskao, `d` ulte numbers ke paar: wo `d` chhote numbers ke aage pahunchta hai aur theek `d` inversions jodta hai. `5 5` ke liye: `L = 3` (3 inversions), `d = 2`, aur `3 2 1 4 5` ban jaata hai `3 4 2 1 5`, jisme `2 + 2 + 1 = 5` inversions hain. Ye bhi utna hi sahi hai, aur `d > 0` hone par `n` kam se kam `L + 1` hona chahiye (sach hai, kyunki tab `k < n(n - 1)/2`). Hum left wala greedy use karte hain kyunki uska proof 1 invariant hai aur uske code me `L` ki khoj nahi. Dono ek hi seekh dikhate hain: **ek bada block dhoondho jo tum samajhte ho, phir bache hue ko 1 number se theek karo.**

**C++.**

```cpp
if (k > n * (n - 1) / 2) { out += "-1\n"; continue; }
long long m = n, rest = k;
while (m > 0 && rest >= m - 1) {
    rest -= m - 1;
    line.push_back(m);
    m--;
}
if (m > 0) {
    line.push_back(rest + 1);
    for (long long v = 1; v <= m; v++)
        if (v != rest + 1) line.push_back(v);
}
```

`n` `long long` ki tarah padha gaya hai, to `n * (n - 1)` 64 bits me banta hai. `int n` ke saath `n = 10^5` ka product lagbhag `10^10` hai aur division se pehle hi wrap ho jaata hai.

**Java.**

```java
if (k > n * (n - 1) / 2) { out.append("-1\n"); continue; }
long m = n, rest = k;
while (m > 0 && rest >= m - 1) {
    rest -= m - 1;
    line.add(m);
    m--;
}
if (m > 0) {
    line.add(rest + 1);
    for (long v = 1; v <= m; v++)
        if (v != rest + 1) line.add(v);
}
```

Yahan `n` bhi `long` hai. Java me overflow hone wala `int` product crash nahi karta: `int` me `100000 * 99999 / 2` deta hai 704982704, aur program chupchaap ek bilkul pahunch wale `k = 3 · 10^9` ke liye -1 print kar deta hai.

**Checker kaise likhoge?** Ye wo skill hai jo chapter chahta hai ki tum practise karo, kyunki apne constructions khud test karne chahiye. Har race ke liye checker:

1. Khud tay karta hai ki jawab hai ya nahi: `k ≤ n(n - 1)/2`. Iske liye wo expected file par bharosa nahi karta.
2. Agar output -1 kehta hai, to sirf tab accept karta hai jab koi jawab na ho.
3. Warna theek `n` tokens padhta hai, jaanchta hai ki har ek 1 se `n` tak ka integer hai, aur koi number do baar nahi.
4. Inversions ginta hai aur `k` se milata hai.

2 loops se ginti `O(n^2)` hai, `n = 10^5` ke liye lagbhag `5 · 10^9` steps: checker ke liye bhi bahut dheema. Fenwick tree (ya merge sort) use karo: line par left se chalo, aur har number ke liye poochho "ab tak dekhe numbers me kitne mujhse bade hain?". Ye `O(n log n)` hai. Aakhir me ye aakhri race ke baad extra tokens reject karta hai. Hamara `checker.py` theek yahi karta hai.

**Complexity boxes.** Brute force `O(n! · n^2)` hai, aur swap simulation kam se kam `O(k)`. Hamara greedy har number ko ek baar chhoota hai: har race `O(n)` aur kul `O(sum of n)`. Isse behtar nahi ho sakta, kyunki humein `n` numbers print karne hain.

## Code likho

Code se pehle sanity checks:

- Kya -1 test `k > n(n - 1)/2` hai, `>` ke saath, `≥` nahi?
- Kya `n(n - 1)/2` 64 bits me banta hai, multiply se pehle `n` khud 64-bit hai?
- Kya loop `rest ≥ m - 1` use karta hai (taaki theek `m - 1` kharch karne wali jagah li jaaye)?
- Kya pivot `rest + 1` hai, `rest` nahi?
- Kya poonchh pivot ko chhodti hai, taaki koi number do baar print na ho?
- Jab sab theek kharch ho jaaye, kya loop aakhri number 1 rakhta hai (`m - 1 = 0` ke saath) taaki line me `n` numbers hon?
- Kya output poore program me 1 string me banta hai, har race ki 1 line?

**Values chhoti rehti hain.** Sirf `k` aur `n(n - 1)/2` bade hain. Jo numbers hum print karte hain wo zyada se zyada `10^5` hain, aur pehle step ke baad `rest` `n` se kam hai. Phir bhi `m` aur `rest` ko `k` wale hi 64-bit type me rakhna `rest -= m - 1` me mixed-type ke jhatkon se bachata hai.

**Brute force ke saath test karo.** Construction ke liye stress test outputs ko nahi milata: brute force koi doosri sahi line print kar sakta hai. Iske bajaye apna solution random chhote `n` aur `k` par chalao, aur uske output par **checker** chalao. "Kya ye -1 hai" wala jawab bhi brute force se milao. Aisa loop `rest` vs `rest + 1` ki galti seconds me pakad leta hai, kyunki `k = 0` aur chhote `k` baar baar aate hain.

[[code-tabs]]

C++ aur Java code step dar step milte hain: -1 test, sabse bada free number rakhne wala loop, pivot, sorted poonchh, aur har race ki 1 output line. C version seedha 1 output buffer me likhta hai. JavaScript me `k ≤ 10^10` aur `n(n - 1)/2 < 5 · 10^9` `2^53` se bahut neeche hain, to plain numbers exact hain.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. `m` aur `rest` dekho: har bada number `m - 1` kharch karta hai, aur pivot bacha hua.

[[visual:k-swaps-line-dry-run]]

4 races dete hain `5 2 1 3 4`, `1 2 3 4`, `-1` aur `6 5 4 1 2 3`. Pehli race me 5 4 kharch karta hai aur 2 aakhri 1. Doosri race me kuch kharch nahi hota, to pivot 1 hai aur line sorted. Teesri race -1 test par ruk jaati hai. Chauthi race me 3 bade numbers `5 + 4 + 3 = 12` kharch karte hain aur pivot 1 0 kharch karta hai.

**Time complexity:** har race `O(n)`: har number ek baar rakha jaata hai, aur poonchh ka loop zyada se zyada `m` numbers par chalta hai. Kul `O(t + sum of n)`, limits par lagbhag `2 · 10^5` simple steps. Swap simulation ko `5 · 10^9` tak swaps chahiye.

**Space complexity:** 1 race ki line ke liye `O(n)`, plus output string.

Dilchasp observations:

- **0 se `n(n - 1)/2` tak har count pahunch me hai.** Koi khaali jagah nahi, isiliye akela -1 case bahut bada count hai.
- **Number ke inversions rakhte waqt hi tay ho jaate hain.** "Mere baad kitne chhote numbers aate hain" sirf is par nirbhar hai ki kaunse numbers free hain, unke order par nahi. Yahi alagpan greedy ko chalaata hai.
- **Jawab ka ek tay dhaancha hai.** Sabse bade numbers ka ulta block, 1 pivot, ek sorted block. Bahut si doosri lines bhi sahi hain; ye banane me aasaan aur saabit karne me aasaan hai.
- **Proof ek invariant hai.** `rest ≤ m(m - 1)/2` har step par sach hai. Construction problems aksar aise saabit hote hain: dikhao ki "abhi bhi mumkin hai" har move ke baad sach rehta hai.
- **Sirf 2 numbers bade hain.** `k` aur bound ko 64 bits chahiye; jo bhi print hota hai wo chhote `int` me aata hai.

Humne kaise test kiya:

- Brute force, jo har line try karta hai, ne har chhota test jaancha (n 7 tak), 4 students ke saare beech ke counts samet.
- Theek `k = n(n - 1)/2`, chhote `n` aur `n = 10^5` ke liye, -1 test me `≥` ki galti pakadta hai.
- `k = n(n - 1)/2 + 1` aur `k = 10^10` -1 wali taraf jaanchte hain.
- `k = 0` aur chhote `k` `rest + 1` ki jagah `rest` rakhna pakadte hain.
- `n = 10^5` ke saath 704982705 aur 4999950000 ke beech ka `k` 32-bit `int` me bana bound pakadta hai.
- `n = 10^5` ke saath random `k` (lagbhag `2.5 · 10^9`) aur maximum se thoda neeche ka `k` swap simulation ko time limit se bahut upar chalaate hain.
- 10 students ki 10^4 races 1 test me bahut si lines aur output format jaanchti hain.

Aam galtiyan:

- `k` `n(n - 1)/2` ke barabar ho to -1 print karna.
- `int n` ke saath `n * (n - 1) / 2` banana: product division se pehle overflow ho jaata hai.
- Pivot bhool jaana: greedy rok kar baaki order me print karna jabki inversions bache hain.
- `rest + 1` ki jagah `rest` rakhna: 1 inversion kam, ya line me ek 0.
- Pivot do baar print karna, ek baar pivot ki tarah aur ek baar sorted poonchh me.
- Output ko sample jaisa banane ki koshish.

Is chapter ke related problems: `no-fixed-point-order` (aisa permutation jisme koi number apni jagah par nahi, ek shift se bana), `far-apart-neighbours` (padosiyon ki property wala permutation, aur proof ki chhote cases -1 hain) aur `order-from-prefix-maxima` (running maximum se permutation dobara banana, phir se sabse chhote free numbers se bharna).

Interview follow-ups:

- **`k` inversions wali lexicographically sabse chhoti line print karo.** Left se chalo aur **sabse chhota** free number `v` rakho jo baaki ko pahunch me chhode: `v - 1` kharch karne ke baad bacha `rest - (v - 1)` zyada se zyada `(m - 1)(m - 2)/2` hona chahiye. Jawab ek sorted prefix, phir 1 pivot, phir ek ulta block hai.
- **Kitni lines me theek `k` inversions hain?** Ye counting problem hai: `n` par ek DP jahan number `n` ko `n` jagahon me se kahin bhi jodna 0 se `n - 1` inversions jodta hai. Prefix sums ke saath ye `O(n · k)` me chalta hai.
- **Ek line di hai, use sort karne me kitne padosi swaps lagenge?** Theek uska inversion count, jo Fenwick tree ya merge sort `O(n log n)` me ginta hai, wahi tool jo hamara checker use karta hai.
- **Agar numbers dohraa sakein to?** Tab barabar numbers kabhi inversion nahi banate, maximum chhota ho jaata hai, aur greedy akele numbers ki jagah har value ki ginti par chalta hai.
- **Agar sirf aage wale student ko hilaa sako to?** Tab pahunch wale counts badal jaate hain, aur tum phir chhote cases haath se shuru karoge.

**Revision card:** zyada se zyada `n(n - 1)/2` inversions, to usse upar -1 print karo; jo number free numbers me `j`-th sabse chhota hai wo `j - 1` inversions banata hai; jab tak `rest ≥ m - 1` sabse bada rakho, phir `rest + 1`, phir baaki order me; `k` ke liye 64-bit.

**Construction problem me pehle dhoondho ki ek move kitna kharch kar sakti hai aur ek aisa bound saabit karo jo toota na ja sake; jab ek move apni seema tak koi bhi raashi kharch kar sake, to ek sire se chalne wala greedy jo jitna ho sake kharch kare, bound ke neeche har value tak pahunchta hai.**
