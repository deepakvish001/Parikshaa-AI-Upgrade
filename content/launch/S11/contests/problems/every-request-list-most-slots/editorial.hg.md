## Samasya

**Requests ke har set ke liye jitni requests poori ho sakti hain, un sabka sum nikaalo.**

```text
Input   Output
3       9
1 3
2 5
4 6
```

Teen requests se 8 lists banti hain. Sirf `{1,3}` aur poori list do requests poori karti hain, aur total 9 hai.

## Samasya samjho

- Touching requests takraati hain, kyunki dono ends use hote hain.
- Ek list ke liye finishing minute ke order me jo fit ho use accept karna optimal hai.
- Yield acceptances ki ginti hai, to acceptances request dar request gin sakte hain.

> **Note:** Lists kabhi banate nahi. Sirf ginte hain ki har greedy state tak kitni pahunchti hain.

## Hal tak pahuncho

### Example 1: ek lambi request ke neeche do chhoti

`[1,2]`, `[3,4]` aur `[1,9]` lo. Pehli jab bhi ho accept hoti hai, 4 lists me. Doosri bhi maujood ho to hamesha, 4 lists. Teesri ko baaki dono ka na hona chahiye, 1 list. Sum 9.

**Kyun ye example?** Teeno requests accept hone ki teen alag shartein dikhati hain.

### Brute force

`2^n` lists me se har ek banao aur solve karo. Karib 20 requests ke baad namumkin.

### Optimal

Finishing minute se sort karo. Greedy sirf apni last accepted request ka end yaad rakhta hai. `f[e]` rakho: pehle walon ki kitni choices use end `e` par chhodti hain. Nayi request `[l, r]` ke liye `S` maano `e < l` wale `f[e]` ka sum. `S` choices me wo accept hoti hai, to jawab me `S · 2^(baad wali requests)` jodo. Phir `e < l` states ek baar rehti hain (request absent), `S` ki ek copy `r` par jaati hai, aur `e ≥ l` states double hoti hain. Doubling ko global factor bana do: tab bas ek prefix half karna aur ek point par jodna bachta hai, jo lazy segment tree O(log n) me karta hai.

## Code likho

Input padho, `totalOverLists` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:every-request-list-most-slots-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: ye bhool jaana ki current ke baad wali requests aazaadi se ho ya na ho sakti hain.

**Greedy ka jawab saare subsets par jodna ho to har greedy state ke subsets gino.**
