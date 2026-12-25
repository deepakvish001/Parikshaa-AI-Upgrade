## Samasya

**Phone u aur time t ke liye wo calls gino jo second t par u wali call ke phone par hain.**

```text
Input         Output
6 3           2
2 3 1 1 4 4   2
5 1           3
4 1
5 4
```

Pehle sample me 5 aur 6 phone 4 par forward karte hain, to ek second baad unki calls saath baithti hain aur phir kabhi alag nahi hoti.

## Samasya samjho

- Har phone se ek hi raasta hai: cycles aur unme behte trees.
- `depth` wo seconds hain jo call ko cycle tak pahunchne me lagte hain.
- Tree par sirf same depth wali calls mil sakti hain. Cycle par alag depth wali bhi mil sakti hain.

> **Note:** Do calls ek baar mil jaayein to hamesha saath chalti hain.

## Hal tak pahuncho

### Example 1: teen phones ki cycle

Cycle ki jagah 0, 1, 2. Jo call jagah 1 se 2 step pehle shuru hoti hai uska phase 1 - 2 = -1 yaani modulo 3 me 2 hai. Jagah 2 par shuru hone wali call ka phase 2 hai. Second 2 par dono jagah 1 par hain aur saath rehti hain.

**Kyun ye example?** Isse dikhta hai ki entry jagah me se depth kyun ghatate hain.

### Brute force

Har sawaal me saari calls chalao. Double hone wale jumps se bhi ye karib n guna q guna 60 steps hain.

### Optimal

Jin phones par koi forward nahi karta unhe baar-baar hatao; jo bachta hai wo cycles hain. Har tree ko uske cycle phone se chalo: depth, entry jagah aur subtree range milti hai. Agar `t < depth[u]`, to walk stack se ancestor `v` lo aur `v` ki range me depth `depth[u]` wale nodes binary search se gino. Warna u ke phase group ki sorted depths me `t` tak wali gino.

## Code likho

Input padho, `sharedRings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:forwarded-calls-meeting-on-one-run]]

Time complexity O(n + q log n) hai aur extra space O(n + q) hai.

Aam galti: un gehri calls ko ginna jo abhi cycle tak pahunchi hi nahi.

**Cycle par call ka phase uski entry jagah minus depth hai.**
