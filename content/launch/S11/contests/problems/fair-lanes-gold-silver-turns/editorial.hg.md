## Samasya

**Saari galiyon ko aise band raaste me lagao jo har kadam par rang badle.**

```text
Input   Output
3 4     1 2 3 4
1 2 G
2 3 S
3 2 G
2 1 S
```

Galiyan 1, 2, 3, 4 stall 1 se 2, phir 3, wapas 2 aur ghar 1 tak jaati hain. Rang sunehra, chandi, sunehra, chandi hain, aur aakhri aur pehli ke rang bhi alag hain.

## Samasya samjho

- Galiyon par dono dishaon me chal sakte hain.
- Rang wala niyam aakhri se pehli gali par bhi lagta hai.
- Bina gali wale stalls ko chhod dete hain.

> **Note:** Aam Euler walk rang nahi dekhta. Yahan har baar stall se guzarne par har rang ki ek gali lagni chahiye.

## Hal tak pahuncho

### Example 1: ek stall par do loops

Stall 2 se 1 aur 3 tak sunehri galiyan hain aur 1 aur 3 tak chandi wali. Stall 1 wali dono ko ek saath baandho aur stall 3 wali dono ko ek saath: do raaste. Stall 2 par chandi partners badlo, to raasta 2, 1, 2, 3, 2 ho jaata hai, chaar galiyon ka ek band raasta.

**Kyun ye example?** Isse dikhta hai ki pehli jodiyan kai raaste de sakti hain aur ek badlaav do ko jod deta hai.

### Brute force

Backtracking se gali ke baad gali try karo. Ye exponential hai aur gini-chuni galiyon par hi chalta hai.

### Optimal

Band raasta har visit par stall ki do galiyan leta hai, ek sunehri aur ek chandi, to har stall par ginti barabar chahiye. Unhe kisi bhi tarah baandho: bandhan follow karne se rang badalne wale band raaste milte hain. Agar do alag raaston ka bandhan ek hi stall par hai, to dono ke chandi partners badlo; ek raasta ban jaata hai jo ab bhi rang badalta hai. Har gali ka raasta DSU me rakho aur har stall par ye karo. Ek se zyada raaste bachein to galiyan judi nahi hain aur jawab -1 hai. Warna bandhan follow karke raasta padho.

## Code likho

Input padho, `processionRoute` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fair-lanes-gold-silver-turns-run]]

Time complexity O((n + m) α(m)) hai aur extra space O(n + m) hai.

Aam galti: Euler circuit algorithm lekar rang greedy chunna.

**Pehle local jodiyan banao, phir jahan cycles chhute hain wahan jodo.**
