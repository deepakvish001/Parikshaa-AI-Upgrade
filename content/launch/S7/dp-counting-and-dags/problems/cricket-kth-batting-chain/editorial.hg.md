## Samasya

**Player 1 se player n tak dictionary order me k-th chain print karo, ya -1.**

```text
Input   Output
5 6 3   1 3 5
3 5
1 3
1 2
2 3
2 5
3 4
```

Chains hain 1-2-3-5, 1-2-5 aur 1-3-5. Player 2 ke paas pehli do hain, to teesri 1-3 se shuru hokar 5 tak jaati hai.

## Samasya samjho

- Jodi one-way hai aur hamesha bade number ki taraf jaati hai.
- Chain player `n` par hi khatam honi chahiye; doosre dead ends nahi ginte.
- `k` 10^18 tak ho sakta hai.

> **Note:** Order pehle alag kadam se tay hota hai, to chhote agle player wali saari chains pehle aati hain.

## Hal tak pahuncho

### Example 1: do blocks

Jodiyan 1-2, 1-3, 2-4, 3-4 aur 2-3 lo, k = 2. 1 se player 2 ke paas do chains hain: 1-2-3-4 aur 1-2-4. To doosri chain 2 se jaati hai. Player 2 par, player 3 ke paas ek chain hai, use skip karo, k 1 ho jaata hai, aur player 4 lo: 1-2-4.

**Kyun ye example?** Isse ek liya gaya kadam aur ek skip hua block dono dikhte hain.

### Brute force

Chains order me banao aur k-th par ruko. 100 players aur skip jodiyon me itni chains hain ki koi computer list nahi kar sakta.

### Optimal

`ways[u]`, yaani `u` se `n` tak chains, bade number se chhote ki taraf gino. Har ginti ko `k` par rok do, kyunki usse badi value se farak nahi padta aur overflow ho sakta hai. `ways[1]`, `k` se kam ho to -1. Warna player 1 se shuru karo. Agle players sort karo. Har ek ke liye, `k` uski ginti ke andar ho to wahan jao; warna uski ginti ghatao aur agla dekho.

## Code likho

Input padho, `kthChain` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cricket-kth-batting-chain-run]]

Time complexity O(n + m log m) hai aur extra space O(n + m) hai.

Aam galti: ginti ko modulo 1000000007 me rakhna. Ginti `k` se compare hoti hai, to wo asli value ya cap honi chahiye.

**Har pehle kadam ke peeche kitna hai ye pata ho, to poore blocks chhalaang sakte ho.**
