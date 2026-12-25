## Samasya

**Har sawal ke liye late flights gino aur unke late minutes jodo.**

```text
Input       Output
5 4         4 65
10 0 5 20   3 25
1 25        1 3
2 10        1 7
4 3
5 7
```

Pehle sawal me flight 1 25 late hai, flight 2 15, flight 3 15, flight 4 10, aur flight 5 ko 0 milta hai kyunki us se pehle 20 ka gap hai. Yaani 4 flights aur 65 minutes.

## Samasya samjho

- Spare time sirf delay ghatata hai; delay 0 se neeche nahi jaata.
- Sawal alag alag hain, to kuch update nahi hota.
- Totals lagbhag 10^14 tak jaate hain, to 64-bit numbers lo.

> **Note:** Jis flight ka delay theek 0 hai wo late nahi. Isse tay hota hai kaunsa binary search chahiye.

## Hal tak pahuncho

### Example 1: teen flights aur do spare gaps

Spare times 3 aur 4 lo, aur flight 1 ko 6 late. Flight 1 6 late, flight 2 3 late, aur flight 3 0. To 2 flights aur 9 minutes.

**Kyun ye example?** Delay theek ek flight par khatam hota hai, jo search ka kinara dikhata hai.

### Brute force

Flight i se aage chalo jab tak delay 0 na ho. Ek walk saari 100000 flights chhu sakti hai, to 100000 sawal lagbhag 10^10 steps lete hain.

### Optimal

`P[j]` ko flight j se pehle ka spare time maano. Flight j `d - (P[j] - P[i])` late hai jab tak wo positive hai. `P` kabhi ghatta nahi, to late flights ek hi block banati hain. Binary search uska ant dhoondta hai. Total ke liye `k` flights `k·(d + P[i])` deti hain minus block par `P` ka sum, aur wo sum doosra prefix array deta hai.

## Code likho

Input padho, `knockOn` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-late-flight-knock-on-run]]

Time complexity O(n + q log n) hai aur extra space O(n) hai.

Aam galti: upper bound se search karna, jo theek time wali flight ko bhi gin leta hai.

**Jab value line par sirf ghatti hai, to jawab ek block hai jise binary search dhoond leta hai.**
