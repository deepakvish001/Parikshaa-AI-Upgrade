## Samasya

**Ek game me jeetne wali pehli chaal dhundho jahan dabbe ko uske ek prime ki power se divide karte hain.**

```text
Input   Output
2       1 3
12 2
```

12 wala dabba 2 aur 1 ki heaps deta hai, 2 wala dabba 1 ki. XOR 2 hai, to sirf size 2 wali heap theek ho sakti hai, 12 ko 4 se divide karke.

## Samasya samjho

- `a[i]` prime powers ka product hai.
- Ek chaal theek ek dabbe ke theek ek prime ka exponent ghatati hai.
- Game tab khatam hota hai jab har dabbe me 1 medal ho.

> **Note:** Chaal baaki primes ko chhooti hi nahi, to ek dabbe ke andar bhi wo alag piles hain.

## Hal tak pahuncho

### Example 1: do dabbe, teen heaps

Dabbe 9 aur 10 lo. Heaps 2 (3 se), 1 (2 se) aur 1 (5 se) hain. XOR 2 hai. Sirf size 2 wali heap 0 tak ja sakti hai, to dabba 1, 9 se 1 par aata hai.

**Kyun ye example?** Isse dikhta hai ki ek dabba do heaps de sakta hai aur XOR batata hai ki kaunsi heap badalni hai.

### Brute force

Game ki saari positions search karo. Positions ki ginti saari heaps ka product hai, jo 10^5 dabbon par namumkin hai.

### Optimal

Har prime power size `e` ki Nim heap hai. Pehla player theek tab jeetta hai jab saare exponents ka XOR `s` 0 na ho. Heap `e XOR s` tak tabhi ghatti hai jab wo `e` se chhota ho; chaal `q^(e - (e XOR s))` se divide karti hai. Har number ko smallest-prime sieve se factor karo. Dabba dar dabba chalo, aur jeetne wali heap wale pehle dabbe me wo chaal rakho jo sabse kam medals chhodti hai.

## Code likho

Input padho, `winningMove` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:captains-share-out-the-medal-b-run]]

Time complexity O(M + n log M), M is the largest number of medals hai aur extra space O(M) hai.

Aam galti: har dabbe ke kul prime factors se ek hi heap banana.

**Jab chaal ek independent hissa badalti hai, to har hissa apni alag heap hai.**
