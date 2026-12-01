## Samasya

**Har round me do sabse bhaari bore `x ≥ y` lo. Agar wo barabar hain, to dono gaye; warna `x − y` ka bora wapas jaata hai. Jab do se kam bore bachein to ruko. Rounds ki ginti aur aakhri bore ka wazan print karo (koi na bache to `0`). Ise `millBags(w)` ke roop me likho.**

```text
Input          Output
5              3 2
6 3 9 5 3
```

Round 1: 9 aur 6, wapas 3. Round 2: 5 aur 3, wapas 2. Round 3: 3 aur 3, barabar. 2 ka bora bachta hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan kaam ke sawaal hain "kya naya bora agli choice ka hissa hai?" aur "kuch na bache to kya print karun?". Pehla sawaal data structure tay karta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Har round **abhi ke do sabse bhaari bore** use karta hai, asli list ke do sabse bhaari nahi.
- Ek round **do bore hataata hai** aur **zyada se zyada ek jodta hai**.
- Barabar bore: **kuch wapas nahi jaata**.
- Hum tab rukte hain jab **do se kam** bore bachein.
- Hum **do numbers** print karte hain: rounds aur aakhri wazan (godown khaali ho to `0`).

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
pair<int, long long> millBags(const vector<long long>& w) {
    // returns {rounds, weight of the bag left, or 0}
}
```

Andar ka hissa abhi nahi pata. Par ye pata hai ki ise baar-baar kya chahiye: "mujhe sabse bhaari bora do", "agla sabse bhaari do", "ye raha naya bora". Zarooraton ki yahi list asli hint hai.

### Input ke baare me sawaal

- Kya `n` 1 ho sakta hai? **Haan.** Tab 0 rounds hain aur bora reh jaata hai: `0 w` print karo.
- Kya wazan dohra sakte hain? **Haan.** Barabar sabse bhaari bore saath me gaayab hote hain.
- Bora kitna bhaari hai? **`10^6` tak.** Fark `x − y` kabhi `x` se bada nahi hota, to koi value kabhi nahi badhti.
- Kitne bore? **100000 tak.**
- Kya bore kisi kram me diye gaye hain? **Nahi**, aur kram bilkul maayne nahi rakhta: sirf wazan rounds tay karte hain.

### Rounds ke baare me sawaal

- Zyada se zyada kitne rounds? Har round kam se kam ek bora hataata hai (do bahar, zyada se zyada ek andar). To **zyada se zyada `n − 1`** rounds.
- Kya naya bora agli choice me shaamil hota hai? **Haan.** Wo baaki boron ki tarah godown me wapas jaata hai.
- Agar kai bore sabse bhaari me barabar hon, to kaunse do? **Koi bhi do.** Barabar wazan aapas me badle ja sakte hain, to nateeja nahi badalta.

### Output ke baare me sawaal

- Kya godown khaali khatam ho sakta hai? **Haan**, jab aakhri do bore barabar hon. Tab wazan `0` print hota hai.
- Kya aakhri bora asli sabse bhaari bora ho sakta hai, bina chhue? `n ≥ 2` par **Nahi**: sabse bhaari bora round 1 me use hota hai.

> **Note:** "**Abhi ke** do sabse bhaari" aur "naya bora wapas jaata hai" ek **priority queue** ki pehchaan hai. Agar bore kabhi na badalte, to ek sort kaafi tha. Kyunki naya bora intezaar wale boron se bhaari ho sakta hai, har round ke baad kram theek karna padta hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
4 9   ->   1 round, 9 - 4 = 5 left   ->   1 5
```

**Kyun ye example?** Ye round wala sabse chhota case hai. Ye output ka roop dikhata hai: pehle rounds, phir wazan.

```text
10 1 1 1   ->   10,1 -> 9;  9,1 -> 8;  8,1 -> 7   ->   3 7
```

**Kyun ye example?** Bacha hua bora har round me sabse bhaari hai. Wo turant phir chuna jaata hai, to "naya bora" theek agli choice ka hissa hona chahiye.

```text
20 9 9 2 1   ->   20,9 -> 11;  11,9 -> 2;  2,2 -> gone   ->   3 1
```

**Kyun ye example?** Bacha hua 11 intezaar kar rahe 9 se bhaari hai. Jo plan ek baar sort karke bache boron ko line ke peeche daalta hai, wo round 2 me 9 aur 2 lega, aur alag jawab par khatam hoga.

Haath se chalane ke liye hum pehla sample lenge: isme ek bacha bora, ek chhota bacha bora, aur ant me ek barabar joda hai.

Kuch observations:

- Hume theek ye operations chahiye: **maximum lo**, **phir se maximum lo**, **ek value daalo**.
- Sorted array maximum `O(1)` me deta hai, par sahi jagah daalne me `O(n)` lagta hai.
- **Max-heap** maximum `O(1)` me deta hai, use `O(log n)` me hataata hai, aur `O(log n)` me daalta hai.
- Zyada se zyada `n − 1` rounds hain aur har ek ko do removals aur zyada se zyada ek insertion chahiye.

### Kaunsa tool aur kyun

Clue map kehta hai: "ab tak ka sabse chhota (ya bada), baar-baar" → **ek heap**. Yahan hume sabse bada chahiye, to ek **max-heap**. Doosri jaanne wali baat ye hai ki har language use kaise banati hai, kyunki is stage ki galti number 8 hai "heap ka galat kram": C++ `priority_queue` default se max-heap hai, Java ka `PriorityQueue` default se min-heap hai, aur Python ka `heapq` min-heap hai (`-weight` rakho).

### Brute force

Sabse seedha idea kahani ke saath chalta hai: har round se pehle bore sort karo aur aakhri do lo.

```python
while len(w) >= 2:
    w.sort()
    x = w.pop()
    y = w.pop()
    rounds += 1
    if x != y:
        w.append(x - y)
```

Ye sahi hai. Har round ek sort leta hai, `O(n log n)`, aur `n − 1` rounds ho sakte hain, to kul `O(n^2 log n)`. 100000 boron ke saath ye lagbhag `10^11` basic steps hain: bekaar. Hum ise sirf chhote tests ke liye `brute.py` ke roop me rakhte hain. Size mehsoos karne ke liye: 100000 rounds, har ek 100000 tak numbers ki list sort karta hai, lagbhag `100000 · 100000 · 17` comparisons hain. Ek arab saade steps prati second par bhi ye kai minute hain, jabki limit ek ya do second hai. Kharcha "do sabse bhaari lo" wale idea me nahi hai, balki unhe dhoondhne ke tareeke me hai: sort ek aisa kram dobara banata hai jo pehle se lagbhag sahi tha.

Ek lubhaane wala beech ka raasta hai **ek baar sort** karke sorted list ko queue ki tarah lena: aage ke do lo, aur bacha bora peeche daalo. Ye tez hai, par galat hai. `20 9 9 2 1` par ye `3 1` ki jagah `4 3` deta hai, kyunki bacha hua 11 intezaar wale 9 se pehle liya jaana chahiye tha.

### Optimal

Saare bore ek max-heap me daalo. Phir:

```python
while len(heap) >= 2:
    x = pop_max(heap)
    y = pop_max(heap)
    rounds += 1
    if x != y:
        push(heap, x - y)
last = top(heap) if heap else 0
```

Python me `heapq` min-heap hai, to hum negative wazan rakhte hain: sabse chhota rakha hua number sabse bhaari bora hai.

```python
heap = [-x for x in w]
heapq.heapify(heap)
x = -heapq.heappop(heap)
heapq.heappush(heap, -(x - y))
```

Chalo ise pehle sample `6 3 9 5 3` par haath se chalate hain. Padhne ke liye heap ko sorted list ki tarah dikhate hain, sabse bhaari pehle (asli heap ek tree kram rakhta hai, par maximum hamesha wahi deta hai):

```text
start      heap = 9 6 5 3 3
round 1    x = 9, y = 6, back 3       heap = 5 3 3 3
round 2    x = 5, y = 3, back 2       heap = 3 3 2
round 3    x = 3, y = 3, equal        heap = 2
stop: one bag left
answer: 3 rounds, last bag 2
```

Doosre sample `5 5 5 5` me do barabar rounds hain:

```text
start      heap = 5 5 5 5
round 1    x = 5, y = 5, equal        heap = 5 5
round 2    x = 5, y = 5, equal        heap = (empty)
answer: 2 rounds, last bag 0
```

Aur jaal wala case `20 9 9 2 1`, jahan bache bore ko line todni padti hai:

```text
start      heap = 20 9 9 2 1
round 1    x = 20, y = 9, back 11     heap = 11 9 2 1
round 2    x = 11, y = 9, back 2      heap = 2 2 1
round 3    x = 2, y = 2, equal        heap = 1
answer: 3 rounds, last bag 1
```

Round 2 me heap ne 11 turant diya, halaanki 11 sabse baad me daala gaya tha. Yahi poori baat hai: heap ko parwah nahi ki bora kab aaya, sirf ye ki kitna bhaari hai.

### Heap ye kaise karta hai

Binary heap ek array hai jise tree ki tarah padha jaata hai: index `i` ke bachche `2i + 1` aur `2i + 2` hain. Niyam hai "har parent apne bachchon jitna ya unse bhaari hai", to sabse bhaari bora hamesha index 0 par hai. Pehle sample ke liye ek sahi heap ye hai:

```text
index:  0  1  2  3  4
value:  9  6  5  3  3
           9
         /   \
        6     5
       / \
      3   3
```

- **Pop** `heap[0]` leta hai, aakhri element ko index 0 par laata hai, aur use **neeche sift** karta hai: jab tak bhaari bachcha usse bhaari hai, usse swap karo. Har level par zyada se zyada ek swap, to `O(log n)`.
- **Push** nayi value ant me rakhta hai aur use **upar sift** karta hai: jab tak parent halka hai, usse swap karo. Phir se `O(log n)`.

9 aur 6 pop karke aur 3 push karke array `5 3 3 3` ho sakta hai: "5 top par hai" ke alawa kisi kaam ke matlab me sorted nahi, aur itna kaafi hai. C aur JavaScript references me theek yahi do loops hain.

> **Note:** Heap boron ko poori tarah sorted **nahi** rakhta. Wo sirf ye guarantee deta hai ki top sabse bada hai. Is samasya ko bas itna hi chahiye, aur isiliye heap sorted array se sasta hai: wo kam kaam karta hai.

Ek galat mod jo dekhne layak hai: C++ me koi likhta hai `priority_queue<long long, vector<long long>, greater<long long>>` kyunki "pichhli baar maine heap aise hi banaya tha". Ye **min-heap** hai. `6 3 9 5 3` par ye pehle 3 aur 3 leta hai (barabar, gaye), phir 5 aur 6 (wapas 1), phir 1 aur 9 (wapas 8): `3 2` ki jagah `3 8`. **Seekh: heap likhne se pehle zor se bolo "mujhe sabse bada chahiye" ya "mujhe sabse chhota chahiye", aur jaancho ki tumhari language default se kya deti hai.**

Doosra galat mod upar wala "ek baar sort, phir queue" plan hai. Ye yahan dono samples paas karta hai, jo ise khatarnaak banata hai. **Seekh: sorted kram tabhi tak achha hai jab tak koi naya item nahi aata; jab bache bore wapas aate hain, kram ko banaye rakhna padta hai, aur ye heap ka kaam hai.**

Teesra galat mod: "code chhota rakhne ke liye fark hamesha wapas daalo, chahe 0 ho". `5 5 5 5` par har round ke baad godown me 0 ke bore aa jaate hain. Round 2 me 5 aur 5 liye aur ek aur 0 daala; round 3 me 0 ke do bore liye aur phir 0 daala; loop 0 ke ek bore aur 2 ki jagah 3 rounds ke saath khatam hota hai. **Seekh: jab niyam kehta hai "kuch wapas nahi jaata", to code ko kuch bhi push nahi karna chahiye, zero bhi nahi.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya meri language me heap **max**-heap hai? C++ default haan; Java `Collections.reverseOrder()`; Python negatives.
- Kya hum **do se kam** boron par rukte hain? Haan, `while size >= 2`.
- Kya `x == y` par push chhodte hain? Haan.
- Kya khaali heap ka jawab `0` hai? Haan.
- Kya `n = 1` sambhala? Haan: loop kabhi nahi chalta, `rounds = 0`, bora print hota hai.

[[code-tabs]]

C version me koi built-in heap nahi, to wo `push` (sift up) aur `pop` (sift down) ke saath ek chhota array heap rakhta hai. JavaScript me bhi koi built-in priority queue nahi, to wo wahi haath se bana heap use karta hai. Dono lagbhag 25 lines ke hain, aur dono ek baar haath se likhne layak hain.

Languages ke kuch notes:

- **C++:** `priority_queue<long long> heap(w.begin(), w.end());` poore vector se `O(n)` me max-heap banata hai. `top()` padhta hai, `pop()` hataata hai aur kuch nahi lautata, to pehle padho, phir pop karo.
- **Java:** `new PriorityQueue<>(Collections.reverseOrder())` max-heap hai. `poll()` top hataata aur lautata hai, `peek()` sirf padhta hai. `PriorityQueue<Long>` har number ko box karta hai; 100000 boron ke liye ye theek hai.
- **Python:** `heapq.heapify` negatives ki list ko usi jagah `O(n)` me heap bana deta hai. Andar jaate **aur** bahar aate dono waqt negate karna yaad rakho; ek sign bhoolne se bekaar wazan milte hain.
- **Output:** ek line par do numbers, ek space se alag.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain: har round do sabse bhaari bore chunta hai aur ya to fark wapas daalta hai ya dono chhod deta hai.

[[visual:chakki-bags-dry-run]]

### Time complexity kya hai?

Heap banane me `O(n)` lagta hai (ya har bore ke liye ek push ke saath `O(n log n)`). Har round do pop aur zyada se zyada ek push karta hai, har ek `O(log n)`, aur zyada se zyada `n − 1` rounds hain. To Time complexity `O(n log n)` hai. `n = 100000` ke saath ye kuch million heap steps hain: har language me limits ke kaafi andar. Theek se: `log2(100000)` lagbhag 17 hai, to har pop ya push zyada se zyada lagbhag 17 swaps karta hai. Har round me teen operations, 99999 rounds, worst case me lagbhag 5 million swaps dete hain. Python `heapq` (jo C me likha hai) ye ek second se kaafi kam me kar deta hai.

### Space complexity kya hai?

Heap me zyada se zyada `n` bore: `O(n)`.

### Dilchasp observations

- Har round me boron ki ginti 1 (barabar nahi wala joda) ya 2 (barabar joda) ghatti hai. To `rounds = (n − left) − equal_rounds`, jahan `left` 0 ya 1 hai. Is pehchaan se tum apna output jaanch sakte ho.
- Wazan kabhi nahi badhte: `x − y < x`. To heap ko input se bada type kabhi nahi chahiye. (Agar niyam `x + y` hota, to jod badh sakta tha aur 64 bits chahiye hote.)
- Jab saare wazan barabar hon, to jawab `n / 2` rounds hai aur aakhri wazan `n` odd ho to `w`, `n` even ho to `0`.
- Sabse zyada rounds, `n − 1`, tab hote hain jab koi round barabar joda na ho, jaise `1 2 4 8 16 32`: 32 aur 16 se 16 bachta hai, phir 16 aur 8 se 8, aur aise hi neeche 2 aur 1 tak, jo 1 chhodte hain. Chhah boron ke liye paanch rounds, aur aakhri bora 1 hai.
- Aakhri wazan ki parity kul wazan ki parity jaisi hai, kyunki har round kul ko `2y` se badalta hai, jo even hai. Ek jaldi sanity check: `6 + 3 + 9 + 5 + 3 = 26` even hai, aur aakhri bora 2 hai.

### Aam galtiyan

- Galti se min-heap (C++ `greater<>`, Java ka default `PriorityQueue`, bina negatives ke Python `heapq`).
- Ek baar sort karna aur kram kabhi theek na karna.
- Barabar boron par `0` wapas push karna. Tab godown hamesha `0` ke bore par khatam hota hai, round ginti badh jaati hai, aur loop 0 wazan ke boron par bhi chal sakta hai.
- Ant me heap khaali ho to kuch print na karna (ya `heap.top()` par crash).

### Ek jaldi stress test

`brute.py` aur apna heap wala hal 1 se 10 wazan ke 1 se 15 boron ki kuch hazaar random lists par chalao. Chhote wazan zaroori hain: wo bahut barabar jode aur intezaar wale boron ke barabar bahut bache bore banate hain, jahan kram ki galtiyan dikhti hain. Observations wali do pehchaan (round ginti aur aakhri bore ki parity) bade random inputs par bhi chalao, jahan brute force milane ke liye bahut dheema hai.

### Hamare tests ke edge cases

Ek bora; do bore; `10^6` ke do barabar sabse bhaari bore; teen barabar bore (ek bachta hai); ek bacha bora jo har round sabse bhaari rehta hai; bache bore jo har intezaar wale bore se halke hain; do ki powers; "ek baar sort" ke liye `20 9 9 2 1` wala jaal; 100000 random bore; sirf 3 alag wazan wale 100000 bore (bahut barabar rounds); aur halke boron ke beech ek bahut bhaari bora.

### Interview ke follow-up sawaal

- "Har round ke baad bacha wazan print karo." Wahi loop, har baar `top` (ya `0`) print karo; output lamba hota hai, algorithm nahi badalta.
- "Har round sabse bhaari aur **sabse halka** bora leta hai." Tab dono sire chahiye: lazy deletion ke saath do heaps, ya ek balanced tree / multiset.
- "Boron ko do groups me baanto taaki jod ka fark sabse kam ho." Ye ek alag, bahut mushkil sawaal hai (subset-sum DP); ye greedy simulation iska jawab nahi deta, chahe milta-julta lage.
- "`10^7` boron ke liye chalao jinke wazan chhote hain (zyada se zyada 1000)." Counting use karo: ek array `cnt[w]` aur sabse bade wazan se neeche chalta ek pointer, heap ki jagah.
- "Bore kis kram me pise wo lautao." Heap me `(weight, id)` jode rakho, aur har bache bore ko nayi id do; heap pehle wazan milata hai.

**Seekh: sort jawab deta hai "abhi kram kya hai"; heap baar-baar jawab deta hai "abhi sabse bada kya hai" jab items aate rehte hain. Jab statement set ko badalta rahe aur seema wala item maangta rahe, heap uthao, aur sabse pehle uski disha jaancho.**
