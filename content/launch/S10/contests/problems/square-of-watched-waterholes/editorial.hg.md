## Samasya

**Watched waterholes ki ginti ke square ki expected value nikaalo.**

```text
Input    Output
4 1      2
1 2 50
```

Ek patrol `W` ko 2 ya 0 banati hai, aadha aadha, to expected square 2 hai.

## Samasya samjho

- `W` random hai, aur `W · W` ka average chahiye.
- Patrol `1 - p/100` chance se fail hoti hai.
- Pair ke dono holes unwatched tab hain jab kisi ko bhi chhoone wali saari patrols fail hon.

> **Note:** `Z` unwatched holes hon to `W = n - Z`, isliye bas `E[Z]` aur `E[Z · Z]` chahiye.

## Hal tak pahuncho

### Example 1: do overlap karti patrols

Ek patrol holes 1 aur 2 cover kare aur doosri 2 aur 3, fail hone ke chance a aur b. Hole 1 chance a se unwatched hai. Holes 1 aur 3 dono a guna b chance se: doosri patrol 3 cover karti hai, 1 nahi.

**Kyun ye example?** Beech wala hole dikhata hai ki dono ko cover karne wali patrol ek hi baar ginni hai.

### Brute force

Patrols ke saare `2^m` sets try karo. 10 patrols ke liye theek, 50000 ke liye namumkin.

### Optimal

`E[Z · Z]` akele chances ka sum aur `x < y` pairs ke sum ka do guna hai. Pair ka chance hai `x` ke unwatched hone ka chance, guna har us patrol ka fail chance jo `y` cover karti hai aur `x` ke baad shuru hoti hai. `y` sweep karo. Har pehle wale `x` ki ek value wala tree rakho. `x = y - 1` ko uske apne chance ke saath daalo. `y` par shuru hone wali patrol `y` se pehle ke prefix ko multiply karti hai; khatam hone par apne start se pehle wale prefix ko wapas divide karo. Root is `y` ka sum hai.

## Code likho

Input padho, `expectedGrant` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:square-of-watched-waterholes-run]]

Time complexity O((n + m) log n) hai aur extra space O(n + m) hai.

Aam galti: `E[W]` ka square lena, ya dono chances aise multiply karna jaise holes independent hon.

**Square pairs ka sum hai, aur segments ke liye pair ek prefix product hai.**
