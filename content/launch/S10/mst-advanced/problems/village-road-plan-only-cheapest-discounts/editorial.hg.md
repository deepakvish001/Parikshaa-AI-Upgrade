## Samasya

**Plan sadkon ko kam se kam total ghatao taaki plan har doosre network ko strictly hara de.**

```text
Input   Output
5 6     3
1 2 5
2 3 2
3 4 4
4 5 3
2 4 3
1 5 5
```

Bahar ki do sadkein hain. Price 3 wali sadak 2-4 plan sadkon 2-3 aur 3-4 ke saath cycle banati hai, aur sirf 3-4 zyada mehngi hai. Price 5 wali sadak 1-5 sadak 1-2 ko bhi 5 se neeche karwati hai. Total ghatav 3 hai.

## Samasya samjho

- Pehli `n - 1` sadkein plan hain, yaani ek spanning tree.
- Har doosri sadak plan ke saath ek cycle banati hai.
- Jawab 32 bits se bahut bada ho sakta hai.

> **Note:** Shuru me plan sabse sasta network ho, ye zaroori nahi.

## Hal tak pahuncho

### Example 1: ek mehnga plan path

Plan 1-2 (6), 2-3 (8) aur bahar ki sadak 1-3 (7) lo. Sadak 2-3 ko 7 se neeche aana hai, to wo 6 ho jaati hai. Sadak 1-2 pehle se 7 se neeche hai. Jawab 2 hai.

**Kyun ye example?** Cycle ki do sadkon me se sirf ek par kaam karna hai, to har plan sadak ko alag se dekhna padta hai.

### Brute force

Har spanning tree banao aur dekho kaunsi bahar ki sadak kis plan sadak ki jagah le sakti hai. Chhote map par bhi trees ki ginti phat jaati hai.

### Optimal

Tree akela minimum spanning tree tabhi hai jab har bahar ki sadak apne path ki har tree sadak se strictly mehngi ho. To plan sadak `e` ko `best` se sasta hona hai, jo use cover karne wali sabse sasti bahar ki sadak hai, aur ghatav `max(0, w - best + 1)` chahiye. Bahar ki sadkein price se sort karo. Har ek ke liye path ke dono siron se upar chadho. Plan sadak par pehli baar aane wala hi sabse sasta hai, to use disjoint set se done mark karo aur dobara mat aao.

## Code likho

Input padho, `discountTotal` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:village-road-plan-only-cheapes-run]]

Time complexity O((n + m) log m) hai aur extra space O(n + m) hai.

Aam galti: har path ki sirf sabse mehngi sadak theek karna. Path ki saari sadkein bahar ke price se neeche honi chahiye.

**Unique minimum tree ke liye har tree edge ko uski jagah le sakne wali sabse sasti edge se compare karo.**
