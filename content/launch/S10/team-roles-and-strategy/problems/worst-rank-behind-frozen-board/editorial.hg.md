## Samasya

**Zyada se zyada `k` pending deals confirm karo taaki jitne ho sakein utne rivals tumse upar aayein.**

```text
Input          Output
3 3 100 3      4
2 50 2 20 60
1 10 2 5 5
3 90 0
```

Ek rival pehle se upar hai. Baaki do ko 1 aur 2 confirmations chahiye aur 3 allowed hain, to dono paar ho jaate hain aur rank 4 hoti hai.

## Samasya samjho

- Rival tumse upar hai agar deals zyada hain, ya deals barabar aur penalty chhoti.
- Penalty bachane ke liye rival apne sabse chhote pending numbers leta hai.
- Zarurat se zyada deals bekaar hain.

> **Note:** Upar gaya har rival rank me theek 1 jodta hai, chahe kharcha kuch bhi ho.

## Hal tak pahuncho

### Example 1: penalty par barabari

Tumhare 2 deals aur penalty 30 hai. Rival ke 1 deal, penalty 25 aur pending numbers 9 aur 4 hain. Ek deal se 2 deals, penalty 29, jo tumse upar hai, to need 1 hai. Penalty 26 hoti to wahi deal 30 deta, barabari, aur dono chahiye hote.

**Kyun ye example?** Isse dikhta hai ki doosra deal kab chahiye.

### Brute force

Saare rivals ke liye `k` par knapsack m · k, yaani 2 · 10^9 steps tak hai.

### Optimal

Har rival ko pehle `s` deals tak pahunchna hai, apne `x = s - solved` sabse chhote numbers se. Agar tab uske theek `s` deals hain aur penalty `p` se kam nahi, to ek aur chahiye. Pending deals kam hon to wo kabhi paar nahi kar sakta. Har paar hone wala rival rank me wahi 1 jodta hai, isliye `k` me zyada se zyada lene ke liye sabse chhoti needs pehle lo.

## Code likho

Input padho, `worstRank` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:worst-rank-behind-frozen-board-run]]

Time complexity O((m + P) log(m + P)), P is the number of pending deals hai aur extra space O(m + P) hai.

Aam galti: hamesha `s - solved + 1` deals maangna. Barabar deals aur chhoti penalty kaafi hai.

**Jab har goal ki keemat barabar ho, to sabse saste goals pehle bharo.**
