## Samasya

**Har trip `l..r` ke liye wo pehla day batao jab uski zyada se zyada `k` moves par lift ride lagti hai.**

```text
Input   Output
7 5 4   4
1 2     5
4 6     0
3 5     -1
2 3
5 6
1 4 1
2 6 0
3 5 2
5 7 0
```

Moves 1-2, 2-3 aur 3-4 days 1, 4 aur 5 par free hoti hain. Trip 1 ek ride le sakti hai, to do moves free chahiye. Ye day 4 hai.

## Samasya samjho

- Trip me `r - l` moves hain, har ek saath wale number ke caves ke beech.
- Jo move ek baar free ho gayi wo hamesha free rehti hai, kyunki tunnels kabhi band nahi hoti.
- Agar `r - l ≤ k` hai, to jawab day 0 hai.

> **Note:** Rides ki ginti groups ki ginti nahi hai. Trip do groups ke beech kai baar aa ja sakti hai.

## Hal tak pahuncho

### Example 1: do groups jo baari baari aate hain

4 caves lo jinme tunnels 1-3, 2-4, 3-4 hain. Moves 1-2, 2-3 aur 3-4 teeno day 3 par free hoti hain. Trip 1..4 me `k = 2` ho to ek free move chahiye, to jawab 3 hai, jabki day 2 par sirf do groups bache hain.

**Kyun ye example?** Isse dikhta hai ki har move ko alag dekhna padta hai.

### Brute force

Har nayi tunnel ke baad har trip ki rides phir se gino. 40000 days, 20000 trips aur 40000 moves me ye namumkin hai.

### Optimal

Pehle har `i` ke liye wo day `joined[i]` nikaalo jab caves `i` aur `i + 1` judte hain. DSU me union by size karo, path compression nahi, aur har link par uska day likho. Dono caves se upar chadho, hamesha chhote day wali side se, jab tak dono mil na jaayein: aakhri day hi jawab hai. Ab trip `joined[l..r-1]` ka `(r - l - k)`-th smallest number maangti hai. Persistent segment tree ka version `i` pehli `i` moves ke days ginta hai, aur do versions ka farq range deta hai. Ek baar neeche utro.

## Code likho

Input padho, `firstDays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:inspector-lift-rides-first-day-run]]

Time complexity O((n + m + q) log n) hai aur extra space O(n log m) hai.

Aam galti: pehle ek cave se seedha root tak chadh jaana. Tab wo links bhi dikhte hain jo dono caves ke milne ke baad bane.

**"Kab kaafi sasta hoga" ko range ke k-th smallest event time me badlo.**
