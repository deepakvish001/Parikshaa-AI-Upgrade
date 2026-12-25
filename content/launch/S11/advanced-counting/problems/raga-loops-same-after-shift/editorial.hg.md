## Samasya

**k pitches par n sur ke loops gino, jahan ghumana aur saare sur uthana kuch nahi badalta.**

```text
Input   Output
2 3     2
```

n = 2 aur k = 3 me ring lambai 1 se 9 aur ring lambai 2 se 3 milta hai. Sum 12 ko 6 se bhaag do to 2.

## Samasya samjho

- Ghumana aur uthana saath ho sakte hain, to ek move dono ki jodi hai.
- Uthana modulo `k` chalta hai.
- Loop ulta karna allowed nahi, to mirror loops alag ho sakte hain.

> **Note:** Ek hi pitch ho to ek hi loop hai.

## Hal tak pahuncho

### Example 1: chhe sur, do pitches

n = 6 aur k = 2 lo. Ring lambaiyan 1, 2, 3 aur 6 hain. Unke terms 64, 16, 8 aur 8 hain: har term totient guna gcd guna 2 ki power (rings ki ginti) hai. Sum 96 hai, aur 96 ko 12 se bhaag do to 8.

**Kyun ye example?** Vishham ring lambai me ek hi uthaav chalta hai, sam me do.

### Brute force

Saare k^n loops banao aur same wale mila do. n aur k ek arab ke paas hon to ye shuru bhi nahi ho sakta.

### Optimal

Alag awaazon ki ginti, saare n·k moves par na badalne wale loops ka average hai. r se ghumao aur s se uthao. Jagahein g = gcd(r, n) rings banati hain, har ek ki lambai L = n/g. Har ring ka ek sur azaadi se chuno. Ring ka chakkar L·s jodta hai, jo modulo k 0 hona chahiye. Ye s ki gcd(L, k) values par hota hai, aur tab k^g loops waise rehte hain. Ring lambai L wale φ(L) ghumaav hain. To n ke divisors L par φ(L)·gcd(L, k)·k^(n/L) jodo, aur inverse se n·k se bhaag do.

## Code likho

Input padho, `countLoops` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:raga-loops-same-after-shift-run]]

Time complexity O(√n · (√n + log n)) hai aur extra space O(number of divisors of n) hai.

Aam galti: pehle sirf ghumaav wale loops ginna aur phir k se bhaag dena. Kuch loops uthane par bhi waise dikhte hain, to har group ka size k nahi hota.

**Do tarah ke moves hon to move ek jodi hai, aur har jodi ke liye dekho wo kya waisa chhodti hai.**
