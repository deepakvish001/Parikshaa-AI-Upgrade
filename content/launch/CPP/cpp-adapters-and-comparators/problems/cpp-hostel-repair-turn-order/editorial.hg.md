## Samasya

**Apne struct ke `priority_queue` ko kaise batate ho ki kaunsi request pehle nikle?**

```text
Input   Output
7       3
1 2 3   2
1 4 1   1
1 4 0   -1
2
2
2
2
```

Teen requests aati hain. Request 2 aur 3 ka level bada hai, aur request 3 neeche wale floor par hai, to calls 3, 2 aur 1 print karti hain. Chauthi call ko khali queue milti hai aur wo `-1` print karti hai.

## Samasya samjho

- `id` likhne ka order hai, isliye koi do requests poori tarah barabar nahi hoti.
- Do calls ke beech nayi request aa sakti hai aur seedha top par ja sakti hai.

> **Note:** comparator ye batata hai ki "kya `a` ko `b` ke baad serve karein?", jo `sort` ke mukable ulta padha jaata hai.

## Hal tak pahuncho

### Example 1: har key ek baar faisla karti hai

Requests (level 2, floor 6), (level 2, floor 1) aur (level 3, floor 9) lo, ids 1, 2 aur 3. Request 3 level se jeetti hai. Request 1 aur 2 ka level same hai, aur floor 1 floor 6 se jeetta hai, to order 3, 2, 1 hai. Chauthi request (level 2, floor 1) bade id ki wajah se request 2 ke baad aati.

**Kyun ye example?** dikhta hai ki agli key tabhi matter karti hai jab pehle wali saari barabar hon.

### Brute force

Requests ko `vector` mein rakho aur har call par sabse sahi wali ke liye sab scan karo. Jawab sahi aata hai par har baar poori list dekhni padti hai.

### Optimal

`priority_queue` teen template arguments leta hai: element type, container aur comparator type. Comparator `operator()` wala struct hai. Top par wo element hota hai jisse koi "bada" nahi, to `true` return karne ka matlab hai `a`, `b` ke neeche jaata hai. Har key ke liye ek line likho: level alag hain to level se faisla; warna floor alag hain to floor se; warna id se. "Bada pehle" ke liye `<` likho, "chhota pehle" ke liye `>`.

## Code likho

Ek `ServeLater` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q log q) hai aur extra space O(q) hai.

Aam galti: `sort` wale signs likhna, jisse sabse kam urgent request top par aa jaati hai.

**Heap comparator mein `true` ka matlab hai "baad mein jaayega".**
