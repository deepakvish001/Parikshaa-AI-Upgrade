## Samasya

**Padosi pannon ke wo runs gino jinke saare remainder claims ek saath sach ho sakein.**

```text
Input   Output
4       9
4 1
6 3
5 2
4 3
```

Sirf chaaron pannon wale run me panna 1 aur panna 4 dono hain, jo modulo 4 par alag bolte hain, to 9 runs believable hain.

## Samasya samjho

- Har panna ek congruence hai; run unka system hai.
- Din bahut bada ho sakta hai, to din try nahi kar sakte.
- Believable run chhota karne par believable rehta hai, isliye sliding window chalti hai.

> **Note:** Chinese remainder theorem se merge karoge to lcm turant overflow hoga, aur merged result se koi panna nikal bhi nahi sakte.

## Hal tak pahuncho

### Example 1: do aur teen ki powers wale teen panne

Panne (12, 5) aur (8, 1) 4 ke baare me bolte hain: 5 aur 1 dono 1 bachate hain. Panna (9, 2) 3 aur 9 ke baare me bolta hai: modulo 3 wo 2 deta hai, 5 jaisa hi. To teeno fit hain.

**Kyun ye example?** Alag numbers wale panne bhi shared prime power ke zariye takra sakte hain.

### Brute force

Har pair ko gcd rule `r1 ≡ r2 (mod gcd(m1, m2))` se check karo. 50000 sahmat pannon par ye ek billion se zyada checks hain.

### Optimal

System theek tab solvable hai jab har prime ke liye alag se solvable ho. Ek prime ke liye sab claims ko sabse badi power wale se milna chahiye. Yaani har `p^k` ke liye wo saare panne jinke `m` ko wo divide karta hai, modulo `p^k` same remainder dein. `10^6` tak ke number me zyada se zyada 19 prime powers hote hain. Har ek ka count aur remainder rakho, right panna jodo, aur takraav rahe tab tak left panne hatao. Har panna ek baar aata aur ek baar jaata hai.

## Code likho

Input padho, `countRuns` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:diary-pages-that-can-all-be-tr-run]]

Time complexity O(M log log M + n log M) hai aur extra space O(M) hai.

Aam galti: sirf primes check karna, ya kai pannon me se ek ke jaane par remainder mita dena.

**Congruences ko prime powers me todo to wo seedhe, hataye ja sakne wale facts ban jaate hain.**
