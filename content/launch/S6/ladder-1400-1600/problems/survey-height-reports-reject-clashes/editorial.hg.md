## Samasya

**Maani hui reports se unchai ke farak wale sawaalon ke jawab do aur takraane wali reports gino.**

```text
Input      Output
4 7        unknown
1 1 2 5    6
1 3 4 2    -6
2 1 4      1
1 2 3 -1
2 1 4
1 4 1 0
2 4 1
```

Points 1 aur 4 pehle jude nahi. Teen reports chaaron ko jodti hain, jisse 6 milta hai. Jo report kehti hai ki 1, 4 se 0 upar hai wo -6 se takraati hai aur phenki jaati hai.

## Samasya samjho

- Takraav tabhi hota hai jab dono points maani hui reports se pehle se jude hon.
- Pata farak dohraane wali report maani jaati hai aur gini nahi jaati.
- Point ka khud se farak 0 hai.

> **Note:** Farak ka jod arabon tak ja sakta hai, isliye 64 bits lo.

## Hal tak pahuncho

### Example 1: ek report se do groups ka judna

Maano B, A se 3 upar hai, aur D, C se 4 upar. Ek report kehti hai C, B se 10 upar hai. Tab D, A se 3 + 10 + 4 = 17 upar hai. Baad me D ko A se 15 upar batane wali report takraati hai.

**Kyun ye example?** Ye do groups jodta hai, isliye dono taraf ke offsets matter karte hain.

### Brute force

Maani hui reports ko graph rakho aur har line par `a` se `b` tak search karo. Lambi chain me har search hazaaron points chalti hai, bahut slow.

### Optimal

Disjoint set rakho jisme `above[x]` yaani `x` ki unchai minus parent ki unchai. find leader lautata hai aur `above[x]` ko leader se unchai bana deta hai. Sawaal me leaders same hon to `above[b] - above[a]`. Report me leaders alag hon to `rb` ko `ra` ke neeche latkao, `above[rb] = above[a] + d - above[b]`. Leaders same hon to milaao aur takraav gino.

## Code likho

Input padho, `heightReports` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:survey-height-reports-reject-c-run]]

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: `above[rb] = d` likhna. Isse bhool jaate ho ki `a` aur `b` apne groups me kahan khade hain.

**Parent tak ka farak rakho, aur compress karte waqt jod do.**
