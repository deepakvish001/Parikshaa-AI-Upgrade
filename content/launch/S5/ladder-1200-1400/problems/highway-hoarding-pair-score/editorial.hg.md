## Samasya

**Hoardings badhti jagahon `x` par brightness `h` ke saath khadi hain. `x[j] − x[i] ≤ k` wale jodon `i < j` par sabse bada `h[i] + h[j] + (x[j] − x[i])` dhoondho, ya `NO PAIR` print karo. Ise `bestPair(x, h, k)` ke roop me likho.**

```text
Input              Output
6 5                13
1 3 4 8 10 15
4 -2 6 1 3 -1
```

1 aur 4 wali hoardings 3 metre door hain, `k = 5` ke andar, aur `4 + 6 + 3 = 13` deti hain. Koi aur chalne wala joda isse achha nahi.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan poochho "kya jawab negative ho sakta hai?" (haan), "agar koi joda na chale to?" (`NO PAIR` print karo) aur "kya theek `k` ka fark chalta hai?" (haan). Har jawab code ki ek line hai.

Chalo statement ko uske **key hisson** me todte hain:

- Jagahein **strictly badhti** hain, to `i < j` matlab `x[i] < x[j]`.
- Joda **chalta** hai jab `x[j] − x[i] ≤ k` (**barabari chalti hai**).
- Rating `h[i] + h[j] + (x[j] − x[i])` hai. Ye seema ke andar **doori ko inaam** deti hai.
- `h` **negative** ho sakta hai, to sabse achhi rating negative ho sakti hai.
- Ho sakta hai koi bhi **chalne wala joda na ho**.
- `n` **35000** tak hai, aur `k` poori sadak dhak sakta hai.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
bool bestPair(const vector<long long>& x, const vector<long long>& h, long long k, long long& best) {
    // returns false if no pair is allowed; otherwise puts the best rating in best
}
```

Andar ka hissa abhi nahi pata. Par ye pata hai ki jawab jodon par maximum hai, aur "koi jawab nahi" ek asli sambhavna honi chahiye, 0 nahi.

### Input ke baare me sawaal

- Kya jagahein sorted hain? **Haan**, strictly badhti. Do hoardings ek jagah nahi.
- Kya `n` 1 ho sakta hai? **Haan.** Tab koi joda nahi: `NO PAIR`.
- Kya do hoardings ek jagah par ho sakti hain? **Nahi**, jagahein strictly badhti hain, to har fark kam se kam 1 metre hai.
- Numbers kitne bade hain? Jagahein `10^9` tak, `h` `−10^9` se `10^9`, `k` `10^9` tak.

### Rating ke baare me sawaal

- Sabse badi rating kya hai? `10^9 + 10^9 + 10^9 = 3 · 10^9`, `10^9` door do chamakdaar hoardings ke saath. Ye `2^31 − 1 ≈ 2.1 · 10^9` paar karti hai.
- Sabse chhoti? Lagbhag `−2 · 10^9 + 1`. Ye bhi doosri disha me lagbhag `int` ke bahar.
- To: har rating ke liye **64-bit** integers.
- Kya doori wala hissa hamesha madad karta hai? **Haan**, `x[j] − x[i]` kam se kam 1 hai, to same brightness wale do jodon me chauda jeetta hai. Par chauda joda dheemi hoardings wala ho sakta hai, to sabse chauda joda hamesha sabse achha nahi.

### Window ke baare me sawaal

- Tay daayen hoarding `j` ke liye kaunsi baayen hoardings uske saath jud sakti hain? Theek wo jinke liye `x[j] − k ≤ x[i] < x[j]`: `j` se theek pehle lagaataar indexes ka ek block, kyunki jagahein sorted hain.
- Jab `j` daayen khisakta hai, kya wo block bhi daayen khisakta hai? **Haan.** Uske dono sire sirf daayen jaate hain: `x[j] − k` badhta hai, aur daayan sira `j − 1` hai.
- Kya block khaali ho sakta hai? **Haan**, jab pichhli hoarding tak ka fark `k` se zyada ho. Tab `j` kisi se nahi judti.

### Output ke baare me sawaal

- Kya jawab 0 ho sakta hai? Haan, sanyog se. Par 0 "kuch nahi mila" wali value nahi honi chahiye: `NO PAIR` aur `0` alag jawab hain.
- Kya jawab negative ho sakta hai? **Haan**, agar har chalne wale jode me dheemi hoardings hon.

> **Note:** Rating dono hoardings ko milati hai: `h[i] + h[j] + x[j] − x[i]`. Is samasya ki trick unhe **alag** karna hai: `(h[i] − x[i]) + (h[j] + x[j])`. Pehla bracket sirf `i` par nirbhar hai, doosra sirf `j` par. Tab tay `j` ke liye hume bas chalne walon me sabse bade `h[i] − x[i]` wala `i` chahiye.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain. Ek line me plan: rating todo, phir har hoarding ka sabse achha saathi ek aisi window me dhoondho jo daayen khisakti hai.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
k = 3, x = 0 3, h = 10 20   ->   10 + 20 + 3 = 33
```

**Kyun ye example?** Dono hoardings theek `k` door hain, aur joda chalta hai. Jo code `< k` use karta hai wo yahan `NO PAIR` print karta hai.

```text
k = 1, x = 1 2 3, h = -5 -7 -9   ->   -11
```

**Kyun ye example?** Har rating negative hai. Jawab `−11` hai, 0 nahi. Jo code `best = 0` se shuru karta hai wo 0 print karta hai.

```text
k = 3, x = 1 2 3 4 5, h = 10 0 0 0 10   ->   13
```

**Kyun ye example?** Do sabse chamakdaar hoardings 4 door hain, bahut door. Sabse achhe chalne wale jode unme se sirf ek use karte hain: `10 + 0 + 3 = 13`. Jo code window bhool jaata hai wo dono das ko jod kar 24 print karta hai.

Haath se chalane ke liye hum pehla sample lenge: isme window chhodne wali hoardings, ek behtar saathi se badla gaya saathi, aur ek sabse achha joda hai jo sabse door wala nahi.

Kuch observations:

- Todne `(h[i] − x[i]) + (h[j] + x[j])` ke saath, `v[i] = h[i] − x[i]` ko `i` ki **saathi value** kaho. Har `j` ke liye sabse achha saathi sabse bade `v[i]` wala chalne wala `i` hai.
- `j` ke liye chalne wale `i` wo indexes `i < j` hain jinke liye `x[i] ≥ x[j] − k`. Jab `j` daayen jaata hai, `x[j] − k` badhta hai, to hoardings window ko **baayen** se chhodti hain, aur har naya `j` **daayen** judta hai.
- To hume ek **sliding window par `v` ka maximum** chahiye jiski chaudai (indexes me) har step par badalti hai. Yahi monotonic deque ka kaam hai.

Ye rahi pehle sample par har daayen sire `j` ke liye window (jagahein, `k = 5`):

```text
j at 3:   window [ 1 ]                 positions >= -2
j at 4:   window [ 1  3 ]              positions >= -1
j at 8:   window [ 4 ]                 positions >= 3   (1 and 3 have left)
j at 10:  window [ 8 ]                 positions >= 5   (4 has left)
j at 15:  window [ 10 ]                positions >= 10  (8 has left)
```

Window ka baayan sira alag-alag maatra me koodta hai (kabhi do hoardings ek saath chhodti hain, kabhi koi nahi), aur daayan sira ek se khisakta hai. Deque dono sambhalta hai: front pops kitni bhi vidaai sambhalte hain, aur har step peeche ek hoarding jodta hai.

Todna chalta kyun hai? Ye bas arithmetic hai: `h[i] + h[j] + (x[j] − x[i]) = (h[i] − x[i]) + (h[j] + x[j])`. Kuch khoya ya joda nahi gaya. Isko kaam ka ye banata hai ki `j` wala hissa `j` ke har saathi ke liye **same** hai, to `i` par maximum karna matlab akele `i` wale hisse ko maximum karna. Aisa todna jisme dono brackets ab bhi dono indexes par nirbhar hon (jaise `x[j] − x[i]` ko saath rakhna) madad nahi karta.

### Kaunsa tool aur kyun

"`k` doori ke andar sabse achha saathi", aur chalte-chalte window daayen khisakti hai: clue map se, "har window me" → **ek monotonic deque**. Window hoardings ki tay ginti nahi balki tay **doori** hai, to baayan sira har step par alag maatra me khisakta hai; deque ko fark nahi padta, kyunki wo front se wo sab hata deta hai jo bahut peeche hai. Har index deque me ek baar aata aur ek baar jaata hai, to poora scan `O(n)` hai. Rating ko `i` wale aur `j` wale hisse me todna hi jode ki samasya ko window-maximum ki samasya banata hai; iske bina koi deque madad nahi karta.

### Brute force

Har `j` ke liye `k` ke andar ki pehle ki hoardings par peeche chalo, aur har ek try karo:

```python
for j in range(n):
    i = j - 1
    while i >= 0 and x[j] - x[i] <= k:
        best = max(best, h[i] + h[j] + x[j] - x[i])
        i -= 1
```

Ye sahi hai (aur "abhi koi jawab nahi" se shuru karne par `NO PAIR` theek print karta hai). Jab `k` chhota ho, pahunch me kam hoardings hoti hain aur ye tez hai. Par jab `k` poori sadak dhake, har `j` pehle ki saari hoardings par peeche chalta hai: `35000 · 35000 / 2 ≈ 6 · 10^8` steps. Hamare anti tests theek yahi karte hain. Python me andar ke loop ka har step kam se kam lagbhag 0.1 microsecond leta hai, to `6 · 10^8` steps ek minute hai; limit 3 seconds hai. Usi test par deque lagbhag `3 · 35000` operations karta hai.

Agar jagahein sorted na hoti to? Tab "pahunch me hoardings" lagaataar indexes ka block nahi hoti, aur deque seedha nahi lagta. Hum pehle hoardings ko jagah se sort karte, har `h` ko uske `x` ke saath rakh kar. Yahan statement unhe sorted deta hai, jo wo step bachata hai, par har window samasya me ye jaanchne layak hai: sliding window ko khisakne ke liye ek kram chahiye.

### Optimal

Indexes ka ek deque `dq` rakho. Wo hamesha do niyam maanta hai:

1. Usme har index current `j` ki **pahunch me** hai: `x[i] ≥ x[j] − k`.
2. Unki saathi values front se back tak **strictly ghatti** hain: `v[dq[0]] > v[dq[1]] > ...`.

To front sabse achha saathi hai. Har `j` ke liye:

1. Front se har wo index **hatao** jo bahut peeche hai: `x[front] < x[j] − k`.
2. Agar deque khaali nahi, to jodi `(front, j)` **try** karo: rating `v[front] + h[j] + x[j]`.
3. `j` **push** karo: pehle back se har wo index pop karo jiski value `≤ v[j]` hai. Wo phir kabhi sabse achhe saathi nahi ban sakte: `j` behtar ya barabar hai, aur `j` zyada der pahunch me rehta hai, kyunki wo aur daayen hai.

```python
for j in range(n):
    while dq and x[dq[0]] < x[j] - k:
        dq.popleft()
    if dq:
        i = dq[0]
        score = h[i] - x[i] + h[j] + x[j]
        best = score if best is None else max(best, score)
    while dq and h[dq[-1]] - x[dq[-1]] <= h[j] - x[j]:
        dq.pop()
    dq.append(j)
```

Kram dekho: hum `j` ko jode ke **daayen** sire ki tarah try karte hain use sambhavit **baayen** sire ki tarah push karne se pehle. Hoarding ko khud se nahi judna chahiye.

Chalo ise pehle sample par, `k = 5`, haath se chalate hain. Jagahein `1 3 4 8 10 15`, brightness `4 −2 6 1 3 −1`, to saathi values `v = h − x` hain `3 −5 2 −7 −7 −16`. Hoardings 1 se numbered hain, deque unke number rakhta hai.

```text
j  x   h   v    drop (x < x[j] - 5)     try front                 push           deque after
1  1   4   3    -                       empty                     push 1         [1]
2  3   -2  -5   need x >= -2: none      1: 3 + (-2) + 3 = 4       push 2         [1, 2]
3  4   6   2    need x >= -1: none      1: 3 + 6 + 4 = 13         pop 2, push 3  [1, 3]
4  8   1   -7   need x >= 3: drop 1     3: 2 + 1 + 8 = 11         push 4         [3, 4]
5  10  3   -7   need x >= 5: drop 3     4: -7 + 3 + 10 = 6        pop 4, push 5  [5]
6  15  -1  -16  need x >= 10: keep 5    5: -7 + (-1) + 15 = 7     push 6         [5, 6]
best = 13
```

Jawab 13 hai, jodi (1, 3) se, 1 aur 4 wali hoardings. Step 3 dekho: hoarding 2 (value `−5`) back se pop hoti hai, kyunki hoarding 3 (value 2) behtar bhi hai aur aur daayen bhi. Step 5 par hoarding 4 (value `−7`) ko **same** value `−7` wali hoarding 5 pop karti hai: back test ka `≤` barabar walon ko bhi pop karta hai, jo deque ko strictly ghatta hua rakhta hai.

Doosra sample, `k = 1`, jagahein `1 2 3`, brightness `−5 −7 −9`, values `−6 −9 −12`:

```text
j  drop             try front                push   deque
1  -                empty                    1      [1]
2  need x >= 1      1: -6 + (-7) + 2 = -11   2      [1, 2]
3  need x >= 2:     2: -9 + (-9) + 3 = -15   3      [2, 3]
   drop 1
best = -11
```

Sabse achha `−11` hai. Kyunki `best` "koi jawab nahi" se shuru hua (Python me `None`, C++ aur Java me ek `found` flag), pehla try use `−11` banata hai, aur baad ka `−15` use nahi harata. `best = 0` ke saath program 0 print karta, ek aisi rating jo kisi jode ki nahi.

Aur teesra example, `k = 3`, jagahein `1 2 3 4 5`, brightness `10 0 0 0 10`, values `9 −2 −3 −4 5`:

```text
j  drop               try front               push   deque
1  -                  empty                   1      [1]
2  need x >= -1       1: 9 + 0 + 2 = 11       2      [1, 2]
3  need x >= 0        1: 9 + 0 + 3 = 12       3      [1, 2, 3]
4  need x >= 1        1: 9 + 0 + 4 = 13       4      [1, 2, 3, 4]
5  need x >= 2:       2: -2 + 10 + 5 = 13     5      [5]
   drop 1
best = 13
```

`j = 5` par bahut achha saathi (value 9) abhi-abhi window chhod chuka, to sabse achha milne wala hoarding 2 hai, aur jodi `(2, 5)` pehle ke 13 ki barabari karti hai. Hatane ke bina code hoarding 1 ko hoarding 5 se `9 + 10 + 5 = 24` ke liye jodta, ek joda jo 4 metre door hai.

> **Note:** Dono `while` loops **alag siron** se **alag kaaranon** se pop karte hain. Front pops **doori** ke baare me hain (jodne ke liye bahut peeche). Back pops **value** ke baare me hain (phir kabhi sabse achha nahi). Inhe mila dena, jaise front ko value se pop karna, ek aisa deque deta hai jo galat sawaal ka jawab deta hai.

### Deque sahi kyun hai

Upar ke do niyam ek invariant hain. Ye raha ki har step unhe kaise bachata hai aur front sahi saathi kyun hai.

- Hatane ke baad har bacha index `x[i] ≥ x[j] − k` rakhta hai, aur hataye gaye theek wo the jinke liye `x[i] < x[j] − k`. Kyunki `x[j] − k`, `j` ke saath sirf badhta hai, hataya gaya index kabhi pahunch me wapas nahi aata. To niyam 1 sach hai, aur jo abhi bhi jud sakta tha wo kuch nahi khoya.
- Kya kisi pehle ke step par **back** se pop hua index is `j` ka sabse achha saathi ho sakta tha? Use kisi `j'` ne pop kiya jiske liye `v[j'] ≥ v[it]` aur `j'` aur daayen tha. Agar pop hua index `j` ki pahunch me hai, to `j'` bhi hai (wo aur daayen hai, to `j` ke aur paas). Aur `j'` (ya jisne use baari se pop kiya, usi tark se) abhi bhi deque me hai kam se kam utni badi value ke saath. To pahunch me sabse achhi value abhi bhi deque me hai. Chhote me: back se hataya gaya har index ek naye index se "dominate" hua tha jo kam se kam utna achha hai aur kam se kam utni der tikta hai. Dominate hue umeedwaron ko phenkna hi is stage ke har monotonic structure ka poora idea hai.
- Niyam 2 (values strictly ghatti) ka matlab hai ki front ki value deque ke saare indexes me sabse badi hai, to wo pahunch me sabse achha saathi hai.

### Samay linear kaise rehta hai

`for` loop ke andar ek `while` loop front ke liye aur ek back ke liye hai. Iski jagah har index ka hisaab gino: har index **ek baar** push hota hai, aur **zyada se zyada ek baar** pop, ya to front se ya back se. To saare pops milakar zyada se zyada `n` hain, aur scan ki Time complexity `O(n)` hai plus har step par har `while` ka ek fail hua test. Ye phir se is stage ka amortized tark hai.

Ek galat mod jo dekhne layak hai: "`best = 0` se shuru karo". Doosre sample par ye 0 print karta hai, aur aisi sadak par jahan har fark `k` se bada hai ye `NO PAIR` ki jagah 0 print karta hai. **Seekh: maximum ki shuruaati value aisi honi chahiye jo koi asli jawab na ho sake: "abhi koi nahi", ya minus anant, kabhi 0 nahi jab jawab negative ho sakte hain.**

Doosra galat mod: front ko tab hatao jab `x[j] − x[front] ≥ k` (`<`/`≤` ki gadbad). Tab theek `k` peeche wala saathi ek step pehle hi hat jaata hai. Theek `k` door do hoardings wala minimal test 33 ki jagah `NO PAIR` print karta hai. **Seekh: "zyada se zyada `k`" ko ek baar, dhyan se, code me badlo, aur theek `k` ke fark ke saath test karo.**

Teesra galat mod window chhod kar **saari** pehle ki hoardings par ab tak ka sabse achha `v[i]` rakhna hai. Ye purani "mujhse pehle ka sabse achha saathi" wali trick hai, aur doori ki seema na ho to sahi hai. Yahan ye bahut door ki hoardings jod deti hai, jaise teesre example ke dono das. **Seekh: chalta maximum bina front pops wala deque hai; jab items expire ho sakte hain, to front pops chahiye, aur isliye deque.**

Chautha galat mod type hai: `int score = h[i] − x[i] + h[j] + x[j]`. `10^9` door do chamakdaar hoardings ki rating `3 · 10^9` hai, aur `int` use ghuma kar negative bana deta hai. **Seekh: type chunne se pehle har term ke worst case ko jodo.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `best` **"abhi koi nahi"** se shuru hua, 0 se nahi? Haan.
- Kya front hatana `x[front] < x[j] − k` hai (taaki theek `k` ka fark rahe)? Haan.
- Kya hum `j` ko daayen sire ki tarah push karne se **pehle try** karte hain? Haan.
- Kya back pop `≤` use karta hai, taaki barabar values bhi hatein? Haan. (`<` bhi sahi jawab deta, lambe deque ke saath; `≤` use strictly ghatta rakhta hai.)
- Kya `x`, `h`, `k` aur har rating **64-bit** hain? Haan.

[[code-tabs]]

Languages ke notes:

- **C++** `front`, `pop_front`, `back`, `pop_back` ke saath `std::deque<int>` use karta hai. `x[j] − k` negative ho sakta hai (jab `x[j] < k`); signed `long long` ke saath ye theek hai.
- **Java** aur **C** deque ko do indexes, `head` aur `tail`, ke saath ek saade array ki tarah rakhte hain. Har index ek baar push hota hai, to `n` size ka array kaafi hai, aur deque kabhi ghoomta nahi.
- **JavaScript** bhi ek array aur do indexes ke saath yahi karta hai; JavaScript array par `shift()` `O(n)` hai, to use loop me front pop ki tarah use nahi karna chahiye.
- **Python** `collections.deque` use karta hai, jiska `popleft` `O(1)` hai. `pop(0)` wali saadi list har front pop ko `O(n)` bana deti.
- Java me "abhi koi nahi" jawab ek boolean `found` hai; C++ me function `bool` lautata hai aur rating ek reference se likhta hai; Python aur JavaScript me `None` aur `null`.
- **Input:** jagahein aur brightness `n` numbers ki do alag lines me aati hain. Saare numbers ek saath padh kar baanto: `n` aur `k` ke baad ke pehle `n` jagahein hain, agle `n` brightness values.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain: har frame ya to pahunch se bahar hoarding hatata hai, ya behtar joda darj karta hai, ya ek hoarding ko future saathi ki tarah push karta hai.

[[visual:hoarding-pair-dry-run]]

### Time complexity kya hai?

Har index ek baar push aur zyada se zyada ek baar pop hota hai. Har step ek comparison bhi karta hai jo har `while` loop ko khatam karta hai. To Time complexity `O(n)` hai; input padhne ke saath, input ke size me linear.

### Space complexity kya hai?

Deque me zyada se zyada `n` indexes: `O(n)`.

### Dilchasp observations

- Deque me kabhi barabar saathi values wale do indexes nahi hote: naya hamesha purane ko pop kar deta hai. To deque values ki strictly ghatti "seedhi" hai, jagah ke kram me baayen se daayen padhi gayi.
- Jab jagahein `s` ke barabar faasle par hon aur `k`, `s` ka multiple ho, to window me theek `k / s` hoardings hoti hain. Hamare "exact" tests yahi shakal use karte hain, jahan bahut jode theek seema par hain.
- Agar saare `h` barabar hain, to rating `2h + (x[j] − x[i])` hai: sabse achha joda bas sabse chauda chalne wala fark hai. Deque use dhoondhta hai kyunki pahunch me sabse baayen hoarding ka `h − x` sabse bada hai.
- Jawab "har `j` ke liye sabse achha `i`" wale usi pass me milta hai, to wahi loop har hoarding ka sabse achha saathi bhi bina extra kharche print kar sakta hai.
- Deque ki lambai batati hai ki sadak kitni "vyast" hai. Jis sadak par `h − x` girta rehta hai (pehle chamakdaar hoardings, baad me dheemi), back se kuch pop nahi hota aur deque poori window jitna bad sakta hai. Jis sadak par `h − x` badhta hai, har nayi hoarding sab pop kar deti hai, aur deque ki lambai 1 hai. Dono kul milakar linear hain.

### Aam galtiyan

- Shuru me `best = 0`: negative jawabon aur `NO PAIR` ke liye galat.
- `≤ k` ki jagah `< k`.
- Bina window ke chalta maximum.
- Rating ke liye `int`.
- Try karne se pehle `j` push karna: hoarding khud se judti hai aur rating `2 h[j]` ghus jaati hai.
- Front pop ki tarah `list.pop(0)` ya `array.shift()`: har baar `O(n)`.
- Hatane wala loop poora bhool jaana: deque tab un hoardings ko yaad rakhta hai jo kab ki window chhod chuki.

### Ek jaldi stress test

100 tak ki jagahon, chhote `k`, aur `−10^9` se `10^9` tak brightness (aur ek "sab negative" variant) ke saath 4 se 25 hoardings ki random sadakein banao, aur `brute.py` se milao. "Sparse" sadakein jodo jahan zyaadatar fark `k` se bade hain, taaki `NO PAIR` aur akele jode aayein, aur `k` step ke grid par "exact" sadakein.

### Deque ko seedhi ki tarah padhna

Deque ki hoardings ki saathi values ko jagah ke kram me baayen se daayen banao. Kyunki back pops wo sab hataate hain jo strictly ooncha nahi, tasveer hamesha daayen ki taraf **neeche** jaati seedhi hai: deque ki sabse purani hoarding sabse achha saathi hai, aur har nayi wali kamzor hai par zyada der pahunch me rahegi. Jab sabse purani front se nikalti hai (bahut peeche), to seedhi ka agla paaydaan sabse achha ban jaata hai. Jab ek mazboot nayi hoarding aati hai, to wo har us paaydaan ko gira deti hai jo usse ooncha nahi aur naya neeche-daayen paaydaan ban jaati hai. Ye "sliding window maximum" wali hi seedhi hai, bas window hoardings ki jagah metre me naapi gayi.

### Tests har galat hal ko kaise pakadte hain

- **`best = 0`:** doosra sample (−11), ek-hoarding wala test, "har fark `k` se upar" wala test, aur dheemi sadakein.
- **`int` rating:** "sabse badi sambhav rating" wala edge test aur bahut chamakdaar sadakein.
- **`< k`:** theek `k` ke fark wala minimal test, "har joda theek `k` door" wala test aur grid sadakein.
- **Window nahi:** "do sabse chamakdaar bahut door" wala edge test aur zyaadatar random sadakein.
- **Peeche scan:** sahi, par `k = 10^9` wali "wide" sadak use lagbhag `6 · 10^8` jode jaanchne par majboor karti hai.

### Hamare tests ke edge cases

Ek hoarding; theek `k` door do hoardings; saare fark `k` se upar; saare chalne wale jode theek `k` door; bahut door ki do chamakdaar hoardings; sabse badi aur sabse chhoti sambhav ratings; window ke theek bahar sabse chamakdaar joda; aisi sadakein jahan har rating negative hai; kam chalne wale jodon wali sparse sadakein; `k` step ke grid; deque bharne wali lambi girti seedhiyan; aur poori sadak dhakne wala `k`.

### Interview ke follow-up sawaal

- "Kaunsi do hoardings, wo bhi print karo." Jab bhi `best` behtar ho, jodi `(front, j)` rakho.
- "Rating `h[i] + h[j] − (x[j] − x[i])` hai (doori ek kharcha hai)." Ise `(h[i] + x[i]) + (h[j] − x[j])` me todo; nayi saathi value ke saath wahi deque chalta hai.
- "Ek doosre se `k` ke andar teen hoardings chuno." Har daayen sire ke liye window ke andar sabse achha joda chahiye: jodi values ka deque, ya window par ek DP, jo ek mushkil follow-up hai.
- "Doori ki seema nahi, par index me zyada se zyada `m` hoardings door." Tab window indexes ki tay ginti hai; wahi deque, doori ki jagah index se hatata hua.
- "Hoardings ek live feed me ek-ek karke aati hain, aur har ek ke baad ab tak ki sabse achhi rating print karo." Scan pehle se waise hi chalta hai: har nayi hoarding ek naya `j` hai, aur uske step ke baad `best` taaza hai.
- "Alag `k` wale bahut se queries." Queries ko `k` se sort karo aur window ko badhta hua socho; ya har `j` ke liye binary search se pehle se nikaalo ki window kahan shuru hoti hai aur `v` ke range maximum ke liye sparse table se jawab do. Tab har query `O(n)` ya zyada structure ke saath usse behtar hai.

**Seekh: jab jodi ka score "baayen wale ka hissa" plus "daayen wale ka hissa" me tootta hai, to jodi ki samasya ban jaati hai "har daayen sire ke liye pahunch me sabse achha baayan hissa". Agar pahunch daayen sire ke saath khisakti hai, to monotonic deque har step ka jawab amortized `O(1)` me deta hai.**
