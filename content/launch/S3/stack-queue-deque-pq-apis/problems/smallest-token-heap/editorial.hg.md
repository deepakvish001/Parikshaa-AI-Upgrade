## Samasya

**Poore numbers wale tokens ek box me jaate hain: `push x` value `x` ka token jodta hai, jahan `|x| ≤ 2 · 10^9`. `pop` sabse chhoti value wala token nikaal kar print karta hai, ya `EMPTY` print karta hai agar box me koi nahi hai. `q` commands order me chalao.**

```
Input:
9
push 40
push -15
push 7
pop
push 7
pop
pop
pop
pop

Output:
-15
7
7
40
EMPTY
```

Pehla `pop` box me -15, 7 aur 40 paata hai, aur -15 sabse chhota hai. 7 wale 2 tokens ek ke baad ek nikalte hain. Aakhri `pop` box ko khaali paata hai.

## Samasya samjho

Kuch bhi likhne se pehle dheere padho aur sawaal poochho.

> **Note:** Yahan tokens kis order me andar gaye, isse farak nahi padta. Sirf unki values maayne rakhti hain. Jo container hamesha sabse chhota (ya sabse bada) item pehle de, wo **priority queue** hai, aur use aam taur par **heap** ki tarah banaya jata hai.

Statement ko tod kar dekho:

- **`push x`** 1 token jodta hai. Values repeat ho sakti hain aur negative ho sakti hain.
- **`pop`** sabse chhota token hata kar uski value print karta hai. Khaali box par ye `EMPTY` print karta hai aur kuch nahi badalta.

Hal ka dhaancha:

```
heap = empty min-heap
push x -> add x
pop    -> if empty: EMPTY, else print the smallest and remove it
```

### Input ke sawaal

- Kitne commands? **1 se 10^5.**
- Values kitni badi? **-2 · 10^9 se 2 · 10^9 tak.** Har value 32-bit `int` me aa jaati hai, jiski limit 2147483647 hai. Par 2 values ka **farak** 4 · 10^9 tak pahunch sakta hai, aur wo `int` me **nahi** aata. Ise yaad rakho.
- Kya print karne ko hamesha kuch hai? **Haan.** Kam se kam 1 `pop` hai.

### Output ke sawaal

- Har `pop` ke liye ek line, order me: ek value, ya `EMPTY`.

## Hal tak pahuncho

Chalo kuch commands haath se chalaate hain.

**Example 1:** upar wala sample → `-15`, `7`, `7`, `40`, `EMPTY`.

**Kyun ye example?** Sabse chhoti value na pehli push hui hai na aakhri. 2 tokens ki value 7 hai. Aur box khaali ho jata hai.

**Example 2:** `push 2000000000`, `push -2000000000`, `pop`, `pop` → `-2000000000`, `2000000000`.

**Kyun ye example?** Ye 2 sabse chhor ki values hain. Inka farak, 4 · 10^9, `int` me nahi aata. Ye ek mashhoor comparator ko tod deta hai, jaise hum dekhenge.

**Example 3:** `pop`, `push -1`, `push -1`, `pop`, `pop` → `EMPTY`, `-1`, `-1`.

**Kyun ye example?** Pehla command khaali box par `pop` hai. Same negative value 2 baar push hoti hai.

Observations:

- Hume baar baar "ab tak ka sabse chhota" chahiye, jab nayi values aati reh rahi hain.
- Ek baar sort karna kaafi nahi, kyunki pushes aur pops mile hue hain.

### Brute force

Har value ek list me rakho. Har `pop` par list me sabse chhoti value dhoondho aur use hatao.

```
pop -> m = smallest in the list; remove m; print m
```

Ye sahi hai, par har `pop` O(n) kharch karta hai. 5 · 10^4 values intezaar me aur 5 · 10^4 pops ke saath ye lagbhag 2.5 · 10^9 steps hain. Har `pop` par poori list sort karna aur bhi bura hai: har pop O(n log n).

### Optimal

Min-heap use karo. `push` aur `pop` dono O(log n) hain, aur sabse chhota padhna O(1).

Yahan 2 main bhashayein default me ulti hain. Is problem ka main sabak yahi hai.

- **C++:** `priority_queue<int>` ek **max-heap** hai: `top()` **sabse badi** value hai. Sabse chhoti ke liye `priority_queue<int, vector<int>, greater<int>>` likho. `push(x)` jodta hai, `top()` padhta hai, aur `pop()` hatata hai aur `void` lautata hai. To `empty()` check karke pehle `top()` padho.
- **Java:** `PriorityQueue<Integer>` default se **min-heap** hai: `poll()` **sabse chhoti** value lautata hai. `offer(x)` jodta hai, `peek()` padhta hai, aur `poll()` hata kar lautata hai, ya `null` agar queue khaali hai. Java me max-heap ke liye tum `Collections.reverseOrder()` doge.

> **Note:** C++ default me max, Java default me min. Agar tum 2 bhashaon ke beech badalte ho, to har baar ye check karo. Yahan `priority_queue<int>` likhna sabse aam galti hai: pehle sample par pehla `pop` -15 ki jagah 40 print karta hai.

Ab Java me lalchaane wala galat mod. Student "safe rehna" chahta hai aur comparator haath se likhta hai: `new PriorityQueue<>((a, b) -> a - b)`. Chhote numbers par ye chalta hai. **Lekin ye galat jawab deta hai!** a = -2000000000 aur b = 2000000000 lo. Asli farak -4000000000 hai. Ye sabse chhote `int` se bhi neeche hai, to ye ghoom kar 294967296 ban jata hai, ek positive number. Ab heap maanta hai ki -2000000000 2000000000 se **bada** hai, aur doosre sample par ye pehle 2000000000 pop karta hai.

> **Note:** Kabhi `a - b` se compare mat karo jab tak pakka na ho ki farak fit hota hai. `Integer.compare(a, b)` use karo, ya bas natural order par bharosa karo. C++ me `greater<int>` sirf `>` use karta hai, to ye overflow nahi ho sakta.

Ek C++ trick tum dekh sakte ho: max-heap me `-x` push karo aur pop karte waqt wapas negate karo. Yahan ye chalta hai, kyunki -2 · 10^9 negate hokar 2 · 10^9 banta hai, jo fit hota hai. Ye -2147483648 ke liye toot jaata, jiska negative `int` me nahi aata. `greater<int>` zyada saaf hai aur hamesha safe hai.

## Code likho

Pehle sanity checks:

- Kya sample ka pehla `pop` -15, sabse chhoti value, print karta hai, 40 nahi?
- Kya -2000000000 aur 2000000000 sahi order me nikalte hain?
- Kya khaali box par `pop` `EMPTY` print karta hai, bina crash aur bina `null` ke?

[[code-tabs]]

C++ `priority_queue<int, vector<int>, greater<int>>` use karta hai aur `pop()` se pehle `top()` padhta hai. Java natural order wala `PriorityQueue<Integer>` use karta hai, `offer` aur `poll` aur `null` check ke saath. Python ka `heapq` saadi list par min-heap hai, Java ke default jaisa. JavaScript aur C me priority queue nahi hai, to wo ek chhota binary heap likhte hain: index `i` ke children `2i + 1` aur `2i + 2` hain.

## Jaancho aur seekho

Chalo code ko pehle sample par chalaate hain.

[[visual:smallest-token-dry-run]]

**Time complexity:** O(q log q): zyada se zyada q values ke heap par har `push` aur `pop` O(log n) hai. Har `pop` par scan O(q^2) tha.

**Space complexity:** heap ke liye O(q).

Dilchasp observations:

- **Heap sorted nahi hota.** Sirf uska root pakka sabse chhota hai. Isiliye ye sorted list rakhne se tez hai.
- **Default order bhashaon me alag hai.** C++ `priority_queue` sabse bada deta hai, Java `PriorityQueue` aur Python `heapq` sabse chhota.
- **Comparator bhi code hai, aur code overflow ho sakta hai.** `a - b` maasoom dikhta hai aur `int` ki limits ke paas galat hai.

Aam galtiyan:

- Jab sabse chhota chahiye tab `priority_queue<int>` (max-heap) use karna.
- ±2 · 10^9 ke paas ki values ke saath comparator `(a, b) -> a - b` likhna.
- Khaali C++ heap par `top()` call karna, ya Java ke `poll()` ka `null` print karna.
- Har `pop` par poori list sort karna: sahi, par bahut dheema.

Is chapter ke related problems: `kth-largest-stream` (ek chhota min-heap jo k sabse badi values rakhta hai) aur `last-stone-heap` (max-heap, doosra default).

Interview follow-ups:

- **Agar `pop` ko sabse bada token lena ho?** C++ `priority_queue<int>` jaisa hai waisa. Java `new PriorityQueue<>(Collections.reverseOrder())`.
- **Agar values 10^18 tak ja sakein?** `long long` / `long` use karo, C++ me `greater<long long>`, aur Java me `Long.compare`, kabhi `a - b` nahi.

**Revision card:** sabse chhota pehle matlab min-heap. C++ `priority_queue<int, vector<int>, greater<int>>`: `empty()` check karo, `top()` padho, phir `pop()`. Java `PriorityQueue<Integer>` pehle se min-heap hai; khaali hone par `poll()` `null` deta hai. `priority_queue<int>` max-heap hai (WA), `(a, b) -> a - b` 2 · 10^9 ke paas overflow hota hai (WA), aur har `pop` par sort karna TLE hai.

**C++ default me sabse bada deta hai, Java sabse chhota, aur comparator ko compare karna hai, ghatana nahi.**
