## Samasya

**`l` se `r` tak ke numbers wale game ki winning pehli chaalein gino.**

```text
Input    Output
3 3      1
12 9 5   0
1 1      1
1 3
2 3
```

Akela 12 do piles rakhta hai, sizes 2 aur 1. Unka XOR 3 hai, aur use theek karne ke liye sirf size 2 wali pile ghatayi ja sakti hai.

## Samasya samjho

- Ek chaal ek number ke ek prime ko chhooti hai; baaki saare exponents waise hi rehte hain.
- Sirf exponent maayne rakhta hai, prime kaunsa hai ye nahi.
- Number 1 me koi pile hi nahi hoti.

> **Note:** Ye game asal me Nim hai. Piles dikh gayi to aage sirf ginti hai.

## Hal tak pahuncho

### Example 1: do numbers, teen piles

Numbers 8 aur 36 lo. 8 ke 2 se pile 3 milti hai, aur 36 se 2 aur 2. Inka XOR 3 hai. 3 ke top bit ki value 2 hai. 3, 2 aur 2 teeno me wo bit hai, to 3 winning chaalein hain: 3 ko 0 karo, ya kisi ek 2 ko 1 karo.

**Kyun ye example?** Isse dikhta hai ki pile ka size XOR ke barabar ho tab bhi wo jeet sakti hai, aur har sahi pile theek ek chaal deti hai.

### Brute force

Har game position search karo. Positions ki ginti saare exponents plus one ka product hai, jo kuch darjan primes ke baad phat jaati hai.

### Optimal

Size `e` wali pile sirf `e XOR X` par ja sakti hai, aur wo `e` se chhota tabhi hai jab `e` me `X` ka top bit ho. To query ko `X` aur ek count chahiye. Har number ko smallest prime factor sieve se factor karo. Ek prefix XOR aur paanch prefix counts rakho, kyunki exponents 20 se kam rehte hain. Phir har query do subtractions hai.

## Code likho

Input padho, `winningMoves` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:badge-prime-strike-duel-run]]

Time complexity O((V + n) log V + q), V = 10^6 hai aur extra space O(V + n) hai.

Aam galti: Poore badge number ko uske saare prime factors ki ek pile maan lena.

**Pehle independent hisse dhoondo, phir poochho ki ek chaal kya kar sakti hai.**
