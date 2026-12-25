## Samasya

**Batao ki theek `k` cards ki windows ulti karke row `a`, row `b` ban sakti hai ya nahi.**

```text
Input         Output
1             YES
6 4
1 2 3 4 5 6
2 3 1 4 5 6
```

Sirf cards 1, 2, 3 jagah badalte hain, length 3 ke ek cycle me. Aisa cycle 2 swaps hai, even ginti, aur `k = 4` me har trick 2 swaps karti hai. Yahan saari even permutations ban sakti hain, to jawab YES hai.

## Samasya samjho

- Window me theek `k` cards hote hain, zyada se zyada `k` nahi.
- Barabar cards me fark nahi kiya ja sakta.
- Dono rows barabar ho sakti hain, tab jawab YES hai.

> **Note:** Trick dobara karne se wapas ho jaati hai, isliye pahunchna dono disha me chalta hai.

## Hal tak pahuncho

### Example 1: ek patli row

`n = 4`, `k = 3` aur row 1 2 3 4 lo. Do tricks se 3 2 1 4 aur 1 4 3 2 milte hain. Dono milkar ghere ko 2 se ghumati hain: 3 4 1 2. Aur kuch nahi milta, to 2 3 4 1 namumkin hai.

**Kyun ye example?** Sirf swaps ki parity patli rows ko nahi samjhati.

### Brute force

Saari milne wali rows jama karo. 10 alag cards ke saath ye laakhon hain, par chhoti rows me yahi search pattern dikha deta hai.

### Optimal

Cases banao. `n = k` me sirf ulti row hai. `n = k + 1` me trick, `n` jagahon ke ghere ka mirror hai, to `b`, `a` ka ghumav ya mirror hona chahiye, even `n` me sirf aadhe. Lambi rows me even `k` ke saath, `k % 4 = 2` ho to saari permutations mumkin hain, aur `k % 4 = 0` ho to sirf even wali. Odd `k` me odd aur even jagah alag rehti hain. `k % 4 = 3` me dono hisse azaad hain, `k % 8 = 1` me dono even hone chahiye, `k % 8 = 5` me dono ki parity ek jaisi. `n = k + 2` aur odd `k` me even jagah sirf ghere ki tarah ghoomti hain, aur ghumav odd jagahon ki parity tay karta hai. Kisi hisse me do barabar cards uski parity azaad kar dete hain. Ghumav string matching se milte hain.

## Code likho

Input padho, `canReach` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:magician-turns-k-cards-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: patla case `n = k + 2` bhoolna, jo pehli baar `n = 9` par alag dikhta hai.

**Chhote search se invariants dekho, aur patle cases alag jaancho.**
