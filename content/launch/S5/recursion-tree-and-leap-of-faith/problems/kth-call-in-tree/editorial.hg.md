## Samasya

**`n ≥ 2` hone par `walk(n)` pehle `walk(n - 1)` aur phir `walk(n - 2)` ko bulata hai; `walk(0)` aur `walk(1)` koi call nahi karte. Calls ko us kram me number do jisme wo shuru hoti hain. Har `n` aur `k` ke liye call number `k` ka argument print karo, bina calls kiye.**

```text
Input    Output
3        4
4 1      2
4 7      0
4 5
```

`walk(4)` ki calls is kram me shuru hoti hain: `4 3 2 1 0 1 2 1 0`. Call 1 `walk(4)` hai, call 7 `walk(2)` hai, call 5 `walk(0)` hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan sabse zaroori sawaal hai "`k` kitna bada ho sakta hai?" Iska jawab turant bata deta hai ki calls sach me kabhi nahi ki ja sakti.

Chalo statement ko uske **key hisson** me todte hain:

- Ek **tay** recursive function hai, `walk`. Use hum nahi likhte; hum uska **call tree** padhte hain.
- `walk(n)` pehle **left** bachche `walk(n - 1)` ko bulata hai, aur **right** bachche `walk(n - 2)` ko sirf tab jab left wala poori tarah khatam ho jaaye.
- Calls ko **us kram me number milta hai jisme wo shuru hoti hain**. Ek call ko apna number usi pal milta hai jab wo shuru hoti hai, apne kisi bhi bachche se pehle. (Is kram ka ek naam hai: **preorder**.)
- Numbering **1** se shuru hoti hai, root `walk(n)` se.
- Hum call `k` ka **argument** print karte hain, 0 se `n` tak ka ek number, kisi cheez ki ginti nahi.
- `k` poore tree jitna bada ho sakta hai: `n = 85` ke liye lagbhag `8.4 · 10^17`.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
int kthCall(int n, long long k) {
    // k == 1: the root itself
    // otherwise: is call k in the left child or the right child?
}
```

Har line abhi nahi pata. Par ye pata hai ki ye ek tree (jiska naam `n` hai) aur ek position `k` leta hai, aur ek argument lautata hai. Aur kyunki `walk(n)` ka har bachcha phir usi tarah ka tree hai, isme recursion ki khushboo hai.

### Input ke baare me sawaal

- Kya `n` 0 ya 1 ho sakta hai? **Haan.** Tab tree ek akeli call hai aur `k` 1 hi hoga.
- `n` kitna bada hai? **85 tak.**
- `k` kitna bada hai? **`size(n)` tak**, tree ki calls ki ginti, aur `size(85) = 840392281454979345`.
- Kya `k` hamesha valid hai? **Haan**: `1 ≤ k ≤ size(n)`.
- Kitne sawaal? **10^4 tak.**

### Numbers ke baare me sawaal

- Kya `size(85)` 64 bits me aata hai? **Haan.** Ye `2^63 ≈ 9.22 · 10^18` se neeche hai.
- Kya ye 32 bits me aata hai? **Nahi.** `size(44) = 2269806339` pehle hi `2147483647` paar kar jaata hai.
- Sabse bada jawab kya hai? **85**, `walk(85)` me `k = 1` ke liye.

### Output ke baare me sawaal

- Kya hamesha jawab hai? **Haan**: har valid `k` tree ki koi na koi call hai.
- Jawab kya ho sakta hai? **0 se `n` tak ka ek number.** Zyadatar ye 0 ya 1 hota hai, kyunki aadhi se zyada calls leaves hain.
- Har sawaal ka ek jawab? **Haan**, har ek ki ek line.

> **Note:** Type chunne se pehle hamesha sabse badi value jaancho. Yahan hum ise theek-theek jaanch sakte hain: sizes `size(m) = 1 + size(m - 1) + size(m - 2)` follow karte hain, aur dikhaya ja sakta hai ki `size(m) = 2 · fib(m + 1) - 1`, jahan `fib(1) = fib(2) = 1`. `fib(86) = 420196140727489673` ke saath, `size(85) = 2 · 420196140727489673 - 1 = 840392281454979345`. Ye ek `long long` me aaraam se aa jaata hai.

JavaScript ke liye ek baat: ek normal `Number` sirf `2^53 ≈ 9 · 10^15` tak exact hai, aur hamara `k` usse bahut aage jaata hai. Isliye JavaScript reference `k` ko ek `BigInt` ki tarah padhta hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo `walk(4)` ka call tree banate hain, har call ka number brackets me. Bachche apne parent ke neeche bane hain, pehle left bachcha.

```text
[1] walk(4)
├── [2] walk(3)
│   ├── [3] walk(2)
│   │   ├── [4] walk(1)
│   │   └── [5] walk(0)
│   └── [6] walk(1)
└── [7] walk(2)
    ├── [8] walk(1)
    └── [9] walk(0)
```

Numbers ko upar se neeche padho: yahi theek wo kram hai jisme calls shuru hoti hain. `walk(4)` sabse pehle shuru hota hai. `walk(2)` ko bulane se pehle poora `walk(3)` chalna chahiye, aur `walk(3)` pehle apne bachche chalata hai. To calls 2 se 6 sab `walk(3)` ki hain, aur calls 7 se 9 `walk(2)` ki.

Ab is tree ke baare me teen sawaal dekhte hain.

```text
n = 4, k = 1   ->  4
```

**Kyun ye example?** Ye sabse aasan case hai: call 1 hamesha khud root hai. Isse hume pehla base case milta hai.

```text
n = 4, k = 7   ->  2
```

**Kyun ye example?** Call 7 right side ki pehli call hai. Wahan pahunchne ke liye hume root (1 call) aur poore left subtree `walk(3)` (5 calls) ke upar se koodna padta hai: 7 - 1 - 5 = 1, to ye right subtree `walk(2)` ki call 1 hai.

```text
n = 4, k = 5   ->  0
```

**Kyun ye example?** Ye tree ke andar gehra hai, teen level neeche, aur uska raasta left, left, phir right jaata hai. Ye hume ek hi niyam baar-baar lagwata hai. Haath se chalane ke liye hum isi ko lenge.

Kuch observations, sabse zaroori hissa:

- **Observation 1:** ek subtree ki calls ko **lagaataar numbers** milte hain. Jab `walk(3)` number 2 par shuru ho gaya, to `walk(3)` khatam hone tak koi doosri call shuru nahi ho sakti, isliye uski 5 calls bina kisi gap ke numbers 2, 3, 4, 5, 6 hain.
- **Observation 2:** to `walk(n)` ke numbers teen blocks me bant jaate hain: root (1 number), phir `walk(n - 1)` ka block (`size(n - 1)` numbers), phir `walk(n - 2)` ka block (`size(n - 2)` numbers).
- **Observation 3:** ek block ke andar kram phir usi tarah ke chhote tree ka kram hai. `walk(4)` ki call 7 right `walk(2)` ki call 1 hai; `walk(4)` ki call 5 `walk(3)` ki call 4 hai.
- **Observation 4:** `walk(n)` ka tree jahan bhi aaye, ek jaisa dikhta hai. `walk(4)` ka right `walk(2)` akele `walk(2)` jaisa hi shakal aur numbering rakhta hai. To ek subtree ka size sirf uske argument par nirbhar hai.

> **Note:** Ye chaar observations ek chhoti drawing se aaye. 9 calls ka tree itna chhota hai ki haath se number ho jaaye aur itna bada ki pattern dikhe. Jab samasya kisi itni badi cheez ki ho jo dikh na sake, to uska sabse chhota roop banao jisme har feature ho, aur us par numbers likho. Learning research bhi yahi kehta hai: cheezon ko haath se draw karna aur likhna unhe sirf padhne se kahin behtar yaad rakhwata hai.

Chalo sizes likhte hain. `size(0) = size(1) = 1`; bade `m` ke liye, root plus dono bachche:

```text
m        0  1  2  3  4   5   6   7   8   9   10    20      44                   85
size(m)  1  1  3  5  9  15  25  41  67  109  177  21891  2269806339  840392281454979345
```

Sizes har kadam par lagbhag 1.62 guna badhte hain (golden ratio, kyunki niyam Fibonacci niyam jaisa dikhta hai). Isi liye `walk(85)` ka tree itna bada hai, aur isi liye neeche wale descent ko 64-bit numbers chahiye.

### Brute force

Sabse seedha idea hai calls karo aur har call shuru hote hi uska argument likh lo:

```python
order = []

def walk(m):
    order.append(m)
    if m >= 2:
        walk(m - 1)
        walk(m - 2)

walk(n)
answer = order[k - 1]
```

List `order` preorder hai, aur entry `k - 1` (list 0 se shuru hoti hai) jawab hai. `walk(4)` ke liye ye `[4, 3, 2, 1, 0, 1, 2, 1, 0]` banata hai.

Ye sahi hai, par isme `size(n)` calls aur `size(n)` memory lagti hai. `n = 20` ke liye ye 21891 hai, theek. `n = 85` ke liye ye lagbhag `8.4 · 10^17` calls hai. Ek second me ek billion calls par bhi isme 26 saal se zyada lagte.

Ek zyada samajhdaar dikhne wala brute force list store nahi karta: wo calls shuru hote hi ginta hai aur call `k` par ruk jaata hai. Memory bachti hai, par agar `k` `walk(85)` ke ant ke paas hai, to wo phir bhi lagbhag saari `8.4 · 10^17` calls karta hai. **Seekh: calls karna hi samasya hai. Hume call `k` dhoondhni hai lagbhag ek bhi call kiye bina.**

### Optimal

Observation 2 pehle hi bata deta hai ki call `k` kis block me hai, sirf sizes se. Chalo ise **leap of faith** se ek recursion banate hain: maan lo `kthCall(m, j)` har chhote tree ke liye pehle se "`walk(m)` ki call `j` ka argument" bata deta hai, aur sirf ye tay karo ki kis chhote tree se poochhna hai.

- **Base case:** `k == 1`. Call 1 root hai: `n` lautao.
- **Root ko chhodo.** Ab dono bachchon ke andar call `k` se pehle tree ki `k - 1` calls aati hain.
- **Left case:** agar `k - 1 ≤ size(n - 1)`, to call `k` left block ke andar hai. Ye `walk(n - 1)` ki call number `k - 1` hai: `kthCall(n - 1, k - 1)` lautao.
- **Right case:** warna, ye poore left block ke aage hai. Un `size(n - 1)` calls ko bhi chhodo: ye `walk(n - 2)` ki call number `k - 1 - size(n - 1)` hai. `kthCall(n - 2, k - 1 - size(n - 1))` lautao.

```python
def kth_call(n, k):
    if k == 1:
        return n
    left = tree_size[n - 1]
    if k - 1 <= left:
        return kth_call(n - 1, k - 1)
    return kth_call(n - 2, k - 1 - left)
```

Aur kisi bhi sawaal se pehle, sizes, ek seedhe loop me:

```python
tree_size = [1, 1]
for m in range(2, 86):
    tree_size.append(1 + tree_size[m - 1] + tree_size[m - 2])
```

Ye koi nayi technique nahi hai. Ye bas ek table hai ki har subtree kitna bada hai, ek baar nikaali gayi, chhote `m` se bade `m` tak, kyunki har size apne pehle ke do sizes use karta hai.

> **Note:** Dekho yahan leap of faith kaisa dikhta hai. `walk` khud **do** calls karta hai aur uska tree bahut bada hai. `kthCall` sirf **ek** call karta hai: wo us side ko kabhi nahi dekhta jisme call `k` nahi hai. To wo root se jawab tak ek akela raasta chalta hai, aur wo raasta zyada se zyada 85 kadam lamba hai.

#### k = 5 par haath se chalao

Chalo `kthCall(4, 5)` ko haath se chalate hain aur frames list karte hain, jaise stack sach me badhta hai:

```text
kthCall(4, 5)   k - 1 = 4, size(3) = 5, 4 <= 5: go left with k = 4
kthCall(3, 4)   k - 1 = 3, size(2) = 3, 3 <= 3: go left with k = 3
kthCall(2, 3)   k - 1 = 2, size(1) = 1, 2 > 1: go right with k = 2 - 1 = 1
kthCall(0, 1)   k == 1: return 0
kthCall(2, 3)   returns 0
kthCall(3, 4)   returns 0
kthCall(4, 5)   returns 0
```

Tree se milao: `walk(4)` ki call 5 `[5] walk(0)` hai. Ye `[3] walk(2)` ka right bachcha hai, jo `[2] walk(3)` ka left bachcha hai, jo root ka left bachcha hai. Left, left, right: theek wahi raasta jo frames ne liya.

Beech wali line dekho. `kthCall(3, 4)` par `k - 1 = 3` `size(2) = 3` ke barabar hai. `walk(3)` ki call 4 uske left subtree ki **aakhri** call hai (`[5] walk(0)` `walk(3)` ki 4th call hai, `walk(3)` ko khud 1st gin kar). `≤` ke saath hum sahi tarah left jaate hain. Yahi barabari wala case hai jahan zyadatar galat solutions toot-te hain.

#### Ek bade tree par haath se chalao

Chalo doosra sample karte hain, `kthCall(10, 111)`:

```text
kthCall(10, 111)   k - 1 = 110, size(9) = 109, 110 > 109: go right with k = 110 - 109 = 1
kthCall(8, 1)      k == 1: return 8
```

177 calls ke tree ke liye do frames. Aur `kthCall(10, 110)`, ek call pehle:

```text
kthCall(10, 110)   k - 1 = 109, size(9) = 109, 109 <= 109: go left with k = 109
kthCall(9, 109)    k - 1 = 108, size(8) = 67, 108 > 67: go right with k = 108 - 67 = 41
kthCall(7, 41)     k - 1 = 40, size(6) = 25, 40 > 25: go right with k = 40 - 25 = 15
kthCall(5, 15)     k - 1 = 14, size(4) = 9, 14 > 9: go right with k = 14 - 9 = 5
kthCall(3, 5)      k - 1 = 4, size(2) = 3, 4 > 3: go right with k = 4 - 3 = 1
kthCall(1, 1)      k == 1: return 1
```

Ek subtree ki aakhri call hamesha right, right, right jaakar ek leaf tak milti hai. Yahan `walk(9)` `walk(9) → walk(7) → walk(5) → walk(3) → walk(1)` par khatam hota hai. Dhyan do ki har baar jab hum right jaate hain, yahan `k` theek us tree ke size ke barabar hai jisme hum pahunchte hain: 41 = `size(7)`, 15 = `size(5)`, 5 = `size(3)`. "Aakhri call" neeche tak "aakhri call" hi rehti hai.

#### Teacher ka bada sawaal

Ab hum Meera ma'am ko jawab de sakte hain: `walk(85)` ki call number 600000000000000000. Descent ke pehle kadam ye hain:

```text
kthCall(85, 600000000000000000)  k - 1 > size(84) = 519390993822245169: go right with k = 80609006177754830
kthCall(83, 80609006177754830)   k - 1 <= size(82) = 198389706189510993: go left with k = 80609006177754829
kthCall(82, 80609006177754829)   k - 1 <= size(81) = 122611581443223181: go left with k = 80609006177754828
kthCall(81, 80609006177754828)   k - 1 > size(80) = 75778124746287811: go right with k = 4830881431467016
...
```

Har kadam ya to left block me jaata hai (`k` 1 ghatta hai) ya poore left block ke upar se koodta hai (`k` bahut zyada ghatta hai). 61 kadam baad descent ek `walk(0)` par pahunchta hai, to jawab 0 hai. Kisi ne us tree ki ek bhi shaakh draw nahi ki.

#### Ye sahi kyun hai: proof ka khaaka

Hum `n` par induction se prove karte hain ki `kthCall(n, k)` har `1 ≤ k ≤ size(n)` ke liye `walk(n)` ki call `k` ka argument lautata hai.

- **Chhote trees:** `n = 0` ya `n = 1` ke liye ek hi valid `k` hai, 1, aur base case `n` lautata hai. Sahi.
- **Bade trees:** `n ≥ 2` lo aur har chhote argument ke liye daawa maan lo. Observations 1 aur 2 se, `walk(n)` ke numbers `1, 2, ..., size(n)` ye hain: root ke liye 1, phir `walk(n - 1)` ki calls ke liye unke apne kram me `2, ..., 1 + size(n - 1)`, phir baaki `walk(n - 2)` ke liye unke apne kram me.
  - Agar `k = 1`, to jawab root ka argument `n` hai. Yahi base case hai.
  - Agar `2 ≤ k ≤ 1 + size(n - 1)`, to call `k` `walk(n - 1)` ki `(k - 1)`-vi call hai, aur `1 ≤ k - 1 ≤ size(n - 1)` wahan ek valid position hai. Maanyata se, `kthCall(n - 1, k - 1)` uska argument lautata hai.
  - Warna `k - 1 - size(n - 1)` 1 aur `size(n - 2)` ke beech hai, kyunki `k ≤ size(n) = 1 + size(n - 1) + size(n - 2)`. Call `k` `walk(n - 2)` ki wahi call hai, aur maanyata use dhak leti hai.

Har case ya to seedha jawab deta hai ya ek chhote tree se ek valid sawaal poochhta hai, to recursion hamesha khatam bhi hoti hai.

> **Note:** Proof dhyan se likha hua leap of faith hi hai. Humne recursion ko kabhi neeche tak follow nahi kiya. Humne sirf jaancha ki har call ek **chhote** tree se ek **valid** sawaal poochhti hai, aur jawab ko sahi tarah jodti hai, yahan use seedha upar bhej kar.

#### Ye kitna gehra jaata hai, aur kitna tez hai?

Har kadam `n` se `n - 1` ya `n - 2` par jaata hai, to ek sawaal me zyada se zyada `n` kadam lagte hain: `n = 85` ke liye stack par zyada se zyada 86 frames. Ye bahut chhota hai. Is chapter ki gehri recursions ke ulat, yahan kisi language ko bada stack nahi chahiye, aur koi Java thread wala jugaad nahi chahiye.

Har kadam `O(1)` kaam karta hai: ek comparison aur ek ya do ghatav. To ek sawaal `O(n)` ka hai, zyada se zyada 85 kadam, aur 10^4 sawaal ek million kadam se kam. Sizes ek baar 85 jod lete hain. Ise brute force ki `8.4 · 10^17` calls se milao.

Ye wahi niyam time = (calls ki ginti) × (har call ka kaam) hai, doosri taraf se. Gully-cricket wali jaisi ginti wali recursion me tree ki har call sach me hoti hai, to time tree ka size hai. Yahan tree sirf ek tasveer hai jis par hum sochte hain; jo calls hum sach me karte hain wo ek raasta banati hain, to time us raaste ki lambai hai.

#### Wahi idea ek loop ki tarah

`kthCall` ka har frame bas apne bachche ka jawab seedha upar bhejta hai. Recursive call lautne ke baad kuch nahi hota. Aisi recursion ko hamesha ek loop ki tarah likha ja sakta hai jo bas arguments badalta hai:

```python
def kth_call_loop(n, k):
    while k != 1:
        left = tree_size[n - 1]
        if k - 1 <= left:
            n, k = n - 1, k - 1
        else:
            n, k = n - 2, k - 1 - left
    return n
```

Dono versions wahi kadam wahi kram me karte hain. Hum recursive wale ko reference rakhte hain kyunki wo leap of faith saaf dikhata hai, aur 86 ki gehrai par wo poori tarah surakshit hai. Par ye rewrite yaad rakho: jab raasta `10^5` ya `10^6` kadam lamba ho sakta hai, to loop wala version hi kabhi stack khatam nahi karta.

#### Dekhne laayak galat raaste

**Galat raasta 1: root bhoolna.** Ye sochna aasan hai "left subtree me `size(n - 1)` calls hain, to agar `k ≤ size(n - 1)` ho to `k` ke saath left jao". Par call 1 root hai, to left subtree ki calls numbers 2 se `1 + size(n - 1)` tak hain. `k - 1` ki jagah `k` ke saath har kadam ek se khisak jaata hai. `walk(2)` aur `k = 2` ke liye ye 2 ko `size(1) = 1` se milata hai, right jaata hai, aur 1 ki jagah 0 jawab deta hai. **Seekh: jab numbering ko blocks me todo, to comparisons likhne se pehle har block ka pehla aur aakhri number likh lo.**

**Galat raasta 2: split par `>` ki jagah `≥`.** "right jao agar `k - 1 ≥ size(n - 1)`" likhna barabari wale case ko right bhej deta hai. Par `k - 1 == size(n - 1)` left subtree ki **aakhri** call hai. Ye case humne `kthCall(3, 4)` ke haath wale run me dekha: `≥` ke saath ye `k = 0` ke saath `walk(1)` me pahunchta, ek aisi position jo hai hi nahi, aur phir ek galat leaf lautata. **Seekh: do cases ke beech ki theek seema test karo: ek block ka aakhri element aur agle ka pehla.**

**Galat raasta 3: sizes `int` me.** Java aur C++ me `int` `2147483647` par ruk jaata hai. Loop aaraam se `size(44) = 2269806339` nikaalta hai aur ek ghooma hua, negative number store karta hai. Wahan se aage sizes ke saath har comparison bekaar hai, aur `n ≥ 45` ke liye descent galat mod leta hai. Chhote samples paas ho jaate hain, to ye galti bade tests tak chhupi rehti hai. **Seekh: ek value ka type uski sabse badi mumkin value tay karti hai, jo humne koi code likhne se pehle nikaal li thi.**

**Galat raasta 4: aakhir me calls kar hi lena.** Calls ko ek-ek karke call `k` tak ginna sahi hai aur har chhota test paas karta hai. Bade `k` ke saath `walk(85)` par ye kabhi khatam nahi hota. **Seekh: tree ka size hi use chalne ki keemat hai. Jab tree bahut bada ho, to poore subtrees chhodne ke liye sizes use karo.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya sizes sawaalon se pehle **ek baar**, 64-bit integers me, nikaale gaye? Haan.
- Kya base case `k == 1` **sabse pehle** aata hai aur `n` lautata hai? Haan. Ye `n = 0` aur `n = 1` ko bhi dhak leta hai, jahan `k` hamesha 1 hai, to hum kabhi `size(-1)` nahi padhte.
- Kya left test `k - 1 <= size(n - 1)` hai, `≤` ke saath? Haan.
- Kya right case root aur left block dono ghatata hai, `k - 1 - size(n - 1)`? Haan.
- Kya `k` ek 64-bit number ki tarah padha gaya (`long long`, `long`, Python `int`, JavaScript `BigInt`)? Haan.

Python, C++ aur Java references bachche ka jawab lautane se pehle ek variable `res` me rakhte hain, taaki neeche ka dry run dikha sake ki har frame ko kya wapas mila.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain. Har frame ek size se left ya right tay karta hai, aur jawab seedha upar bheja jaata hai. Frames neeche jaate waqt `k` ko chhota hote dekho.

[[visual:kth-call-dry-run]]

### Time complexity kya hai?

Sizes banane me 85 kadam lagte hain, ek baar. Har sawaal tree ke ek raaste par neeche jaata hai, zyada se zyada `n ≤ 85` kadam, har ek `O(1)`. To Time complexity har sawaal ke liye `O(n)` aur kul `O(t · n)` hai, `t = 10^4` ke liye ek million kadam se kam.

### Space complexity kya hai?

Sizes 86 numbers lete hain. Recursion raaste ke har kadam ka ek frame rakhti hai, zyada se zyada 86 frames: `O(n)`. Ek `while` loop ki tarah likha jaaye jo `n` aur `k` badalta hai, to ise `O(1)` extra space chahiye, kyunki har frame bas apne bachche ka jawab bina badle upar bhejta hai.

### Dilchasp observations

- `walk(85)` ke tree me `8.4 · 10^17` calls hain, par unme se kisi ek ko dhoondhne me zyada se zyada 85 kadam lagte hain. Ek subtree ka **size** jaanna hume use bina dekhe chhodne deta hai.
- `walk` har call me do calls karta hai; `kthCall` ek. Tree wahi, par ek search poora tree chalti hai aur doosri ek akela raasta.
- Subtree sizes Fibonacci niyam plus ek follow karte hain, to wo `1.62^n` ki tarah badhte hain. `n - 1` aur `n - 2` par do branches wali recursion hamesha exponential hai, aur isi liye walk nahi, descent sahi auzaar hai.
- Sizes ek table me chhote `m` se bade `m` tak nikaale jaate hain. Ye table bharne ka hamara pehla swaad hai jisme har value pehle wali values use karti hai; agla stage isi idea par poori technique banata hai.
- `walk(n)` me `fib(n + 1)` leaves aur `fib(n + 1) - 1` andar ki calls hain, to saari calls me se aadhi se thodi zyada leaves hain. Isi liye random `k` lagbhag hamesha 0 ya 1 deta hai, aur isi liye hamare tests jaan-boojh kar tree ke andar gehri calls bhi chunte hain.

### Aam galtiyan

- Left size se `k - 1` ki jagah `k` milana: bhool jaana ki root ka number 1 hai.
- Right side ke liye `>` ki jagah `≥`: left subtree ki aakhri call right bhej di jaati hai.
- `int` sizes ya `int` `k`: `n = 44` se galat.
- Calls karke ginna: sahi, par bade `k` ke liye bekaar.
- JavaScript me 18 digit wale `k` ke liye `Number(k)`: wo round ho jaata hai, aur jawab galat ho sakta hai.
- Base case se pehle `size(n - 1)` check karna: `n = 0` ke liye ye `size(-1)` padhta hai, jo C++ aur Java me array ke bahar hai, aur Python me chupchaap aakhri element.

### Edge cases jo hamare tests jaanchte hain

`n = 0` aur `n = 1`; `walk(3)` aur `walk(4)` ki har call kram se; root, aakhri call, left subtree ki aakhri call aur right ki pehli call, chhote `n` ke liye aur `n = 85` ke liye; dono parity ke trees (even `n` ke liye aakhri call `walk(0)` hai aur odd `n` ke liye `walk(1)`); 45 se upar ke `n`, jahan 32-bit sizes toot-te hain; random, gehri aur seema wali positions ke 10^4 sawaal.

### Interview follow-ups

- "`n` aur left, left, right jaisa ek raasta diya hai, us call ka number kya hai?" Raaste par neeche jao aur jodte jao: left jaana 1 jodta hai (parent), right jaana `1 + size(n - 1)` jodta hai. Ye wahi descent hai, ulta padha hua.
- "Calls ko us kram me number do jisme wo **khatam** hoti hain." Tab ek call ko apna number dono bachchon ke baad milta hai. Blocks ban jaate hain: left block, right block, phir root. Wahi descent root ko ant me rakh kar chalta hai.
- "Call `k` kitni gehri hai?" Descent ke kadam gino.
- "Pehli `k` calls me se kitni `walk(0)` hain?" Ek doosri table banao, `zeros(m)`, `walk(m)` ke andar `walk(0)` calls ki ginti, usi tarah ke loop se. Phir pehle ki tarah neeche jao, aur har baar jab poore left block ke upar se koodo, uske liye `zeros(n - 1)` jodo; ant me, 1 jodo agar jis call par pahunche wo khud ek `walk(0)` hai.
- "Agar `walk(n)` `walk(n - 1)`, `walk(n - 2)` aur `walk(n - 3)` ko bulata to?" Sizes `1 + size(n - 1) + size(n - 2) + size(n - 3)` ban jaate hain, aur descent do ki jagah teen blocks jaanchta hai.
- "Agar `n` `10^5` tak ho sakta to?" Sizes ab 64 bits me nahi aate, par `k` abhi bhi aata hai. Har size ko `2 · 10^18` par rok do: usse bada koi bhi subtree kisi bhi valid `k` se bada hai, to comparisons sahi rehte hain. Raasta ab `10^5` kadam lamba hai, to descent ko recursion ki jagah ek `while` loop ki tarah likho, gehre stack se bachne ke liye.

**Reflection se nayi seekh purane idea se judti hai: is chapter ki gully-cricket wali samasya me humne ek tree ki calls draw karke gini thi; yahan hum unhi ginti, subtree sizes, se ek aise tree me ek call dhoondhte hain jo draw karne ke liye bahut bada hai. Leap of faith wahi hai: chhote tree par bharosa karo, aur sirf ye tay karo ki kahan dekhna hai.**
