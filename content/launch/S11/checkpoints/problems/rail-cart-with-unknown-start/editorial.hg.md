## Samasya

**Commands ke wo blocks gino jinke baad cart ki position start par depend nahi karti.**

```text
Input         Output
5 5           6
3 -4 2 4 -1
```

Khuli walk 0, 3, −1, 1, 5, 4 hai. Block is walk ki ek window hai, aur wo tab settled hai jab window ki sabse oonchi aur sabse neechi value me 5 ya zyada fark ho. Chhe windows aisi hain.

## Samasya samjho

- Buffers do possible positions ko sirf paas laate hain.
- Do starts ka order kabhi nahi badalta.
- Isliye 0 aur W wali carts dekhna kaafi hai.

> **Note:** Block `l..r` ki window me command `l` se pehle wala point bhi aata hai.

## Hal tak pahuncho

### Example 1: jaana aur lautna

W = 6 aur commands 4, −3. Khuli walk 0, 4, 1 hai, span 4, jo 6 se kam hai. Start 0 se W − 4 = 2 tak buffer nahi chhoote, to alag jagah khatam hote hain. Ek command −5 jodo: walk −4 tak jaati hai, span 8, aur har start ek saath khatam hota hai.

**Kyun ye example?** Net move chhota hai, phir bhi block settled hai. To sirf sum se kuch pata nahi chalta.

### Brute force

Har block ko har start se simulate karo. Ye n² · W steps hain; har block par sirf do carts bhi karib 2.5 billion steps hain.

### Optimal

Maano block ki khuli walk zyada se zyada A neeche aur B oopar jaati hai. A se W − B tak ke starts buffer nahi chhoote aur alag rehte hain. To jab tak A + B < W, kam se kam do alag ends hain. A + B jab W tak pahunchta hai, 0 wali aur W wali cart mil chuki hoti hain. Isliye prefix sums ki wo windows gino jinme max − min ≥ W ho. Lambi window me ye property bani rehti hai, to left pointer chalao aur max, min do deques me rakho.

## Code likho

Input padho, `countSettled` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:rail-cart-with-unknown-start-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: span ko W se bada maangna, ya ginti 32 bits me rakhna.

**Siron par rukne wali walks theek tab milti hain jab khuli walk pinjre jitni chaudi ho.**
