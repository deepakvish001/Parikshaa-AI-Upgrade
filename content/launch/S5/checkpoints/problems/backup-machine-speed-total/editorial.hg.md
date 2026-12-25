## Samasya

**Do ya zyada machines ke har block ki doosri sabse badi speed ka jod nikaalo.**

```text
Input     Output
4         22
5 2 7 4
```

Line 5 2 7 4 me chhe blocks hain, backups 2, 2, 4, 5, 4 aur 5. Jod 22 hai.

## Samasya samjho

- Block me kam se kam do bagal wali machines hoti hain.
- Do barabar sabse badi speed ho to backup wahi badi speed hai.
- Total lagbhag 5 · 10^15 tak jaata hai, to 64-bit type lo.

> **Note:** Barabar speeds ko position se rank karo, taaki har block ki theek ek backup machine ho.

## Hal tak pahuncho

### Example 1: do dheemi machines ke beech ek tez

3 9 4 lo. Sabse dheemi 3 hai: block 3 9 me theek ek tez machine hai, to 3 ek baar ginta hai. Use delete karo. Ab 4: block 9 4 aur block 3 9 4 use lete hain, to 4 do baar. Jod 11 hai.

**Kyun ye example?** 3 delete karne ke baad bhi lamba block positions se gina jaata hai, sirf list ke padosiyon se nahi.

### Brute force

Har block ko left end se badhao aur do sabse badi rakho. Lagbhag 5 · 10^9 blocks hain, jo bahut zyada hain.

### Optimal

Machines ko speed, phir position se sort karo. Sabko doubly linked list me rakho, positions 0 aur n+1 par sentinels. Abhi wali x ke liye list me bachi har machine behtar hai. Left me behtar padosi a ho, to block left[a] ke baad se a tak shuru ho sakta hai aur x se b se pehle tak khatam. Isse (a-left[a])·(b-x) blocks milte hain; right taraf bhi waisa hi. Unki ginti ko speed se guna karke jodo, phir x delete karo.

## Code likho

Input padho, `backupTotal` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:backup-machine-speed-total-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: do bade gaps ko 32-bit arithmetic me multiply karna.

**Sorted kram me delete karne se linked list bade padosi dhoondhne wali ban jaati hai.**
