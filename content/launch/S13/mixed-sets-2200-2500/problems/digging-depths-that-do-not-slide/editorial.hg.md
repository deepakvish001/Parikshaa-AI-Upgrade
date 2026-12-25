## Samasya

**Har square ke liye ek depth chuno taaki coins minus slides ke payments jitna ho sake utna bada ho.**

```text
Input       Output
2 3 2 2 3   27
5 2
5 8
6 6
2 9
5 2
3 2
```

Ek square depth 2 tak jaata hai aur baaki sab depth 1 tak. Ye 33 coins minus uske do padosiyon me se har ek ke 3, yaani 27.

## Samasya samjho

- Payment do depths ke sum ko dekhta hai, unke difference ko nahi.
- Agar `T < K` hai, to ek gehra square akela bhi bhar sakta hai, depth 0 ke saath bhi.
- Coins depth ke saath badhna zaroori nahi, isliye koi greedy kram kaam nahi karta.

> **Note:** Jab har square apni best value se shuru hota hai, to har loss kam se kam 0 hota hai.

## Hal tak pahuncho

### Example 1: do squares jo ek hi cheez chahte hain

Do squares lo, `K = 2`, `T = 2`, `P = 5`, aur dono me coins 4 aur 7. Akele har ek depth 2 chahta hai, saath me 14, par sum 4 `T` se do upar hai aur 10 lagte hain. Depths 2 aur 0 se 7 milte hain. Depths 1 aur 1 se 8 milte hain aur kuch nahi lagta. Jawab 8 hai.

**Kyun ye example?** Sirf ek square badalne se 2, 2 se 1, 1 tak best steps se nahi pahunchte.

### Brute force

Kul `(K+1)^(R·C)` choices hain, 144 squares ke liye itni ki koi computer try nahi kar sakta.

### Optimal

Har square ko source se sink tak `K + 1` links ki ek chain do. Link `d` kaatna matlab depth `d`, aur uska kharch best value minus `g_d` hai. Cut kisi pair ka paisa tab le sakta hai jab ek node source side par ho aur doosra sink side par. Isliye table ko chessboard ki tarah colour karo aur white squares ki chains ulti kar do. Ab "kam se kam x gehra" dark squares ke liye source side hai aur white ke liye sink side. `a + b - T` un `x` ki ginti hai jinke liye `a ≥ x` aur `b ≥ T + 1 - x`. Aise har `x` ko `P` size ka link do. Jab `x` ya `T + 1 - x` 1 se kam ho, to source ya sink lo. Jawab best values ka sum minus minimum cut hai.

## Code likho

Input padho, `bestDig` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:digging-depths-that-do-not-sli-run]]

Time complexity O(flow on R·C·K nodes and about 3·R·C·K links) hai aur extra space O(R·C·K) hai.

Aam galti: square ke number se colour karna, ya source aur sink wale links chhod dena.

**Agar kharch do cheezon ke ek hi side par hone se aata hai, to unme se ek ko flip karo.**
