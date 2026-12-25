## Samasya

**Kai batch games ke jod me jeetne wali pehli chaalein gino.**

```text
Input   Output
3 2     1 1 2
7 2
3 3
5 3
```

Shelves ki values 2, 1 aur 1 hain. XOR 2 hai, to Asha jeetti hai, aur sirf shelf 1 ko zaroori value tak badla ja sakta hai.

## Samasya samjho

- Har shelf alag game hai, to shelf values ka XOR faisla karta hai.
- Ek chaal chhote crate ke 1 se k batch doosre crate se nikaalti hai.
- Jawab chaalein ginta hai, shelves ya positions nahi.

> **Note:** Jab tak `q = big // small` batch fit hote hain, chhota crate nahi badalta. Uske baad roles palat jaate hain, bilkul Euclid algorithm ki tarah.

## Hal tak pahuncho

### Example 1: positions ki ek lambi line

k = 3 lo aur maano line ki pehli position ki value 2 hai. Agli teen positions ko 0, 1 aur 3 milta hai, kyunki har ek pichhli values dekhti hai. Phir 2, 0, 1, 3 hamesha repeat hota hai.

**Kyun ye example?** Isse dikhta hai ki poori line ek number se pata chal jaati hai.

### Brute force

Game tree search karo. 10^18 tak ke crates me ye namumkin hai.

### Optimal

`h` ko `(small, big mod small)` ki value maano. Positions `(big mod small + j·small, small)`, j = 1, 2, ..., ek line banati hain aur har ek pichhli k tak jaati hai. Unki values 0..k ke baaki numbers kram se hain, phir k + 1 period se repeat. To `r = q mod (k+1)` ke saath value r = 0 par `h`, r ≤ h par `r - 1`, warna `r` hai. Ise Euclid chain ke neeche se nikalo. Koi bhi k padosi values alag hain, to ek shelf par zyada se zyada ek jeetne wala `m` hai: dekho zaroori value q se pehle aakhri baar kahan aati hai aur wo k kadam ke andar hai ya nahi.

## Code likho

Input padho, `winningMoves` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-crates-full-batch-picking-run]]

Time complexity O(n log V), V is the largest crate hai aur extra space O(log V) hai.

Aam galti: sirf shelf value ghataane wali chaalein dhoondhna. Is game me chaal value badha bhi sakti hai.

**Limit wali subtraction line periodic hoti hai, aur pattern sirf pehli value se badalta hai.**
