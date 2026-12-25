## Samasya

**Sabse kam pehle chakkar batao jo har row khaali kar sakein.**

```text
Input       Output
5 5         4
3 5 4 2 1
1 3 3
2 4 2
1 2 4
4 5 1
1 5 2
```

4 chakkar me row 5 ko chakkar 4 se 1 milta hai, aur baaki har row ke paas pehle se kaafi hai. 3 chakkar me row 5 ko kuch nahi milta.

## Samasya samjho

- Chakkar `v` se kam bhi utha sakta hai, isliye row ko bas kaafi total capacity chahiye.
- Chakkar chhode ya aage-peeche nahi kiye ja sakte: jawab list ka prefix hai.
- Sab rows shuru se khaali hon to jawab `0` hai.

> **Note:** Rows aapas me muqabla nahi karti, kyunki har row ki ginti alag chuni jaati hai.

## Hal tak pahuncho

### Example 1: teen rows aur teen chakkar

Rows 2, 4 aur 1. Chakkar hain: rows 1 se 2 par 2, rows 2 se 3 par 2, rows 3 se 3 par 5. Row 1 chakkar 1 leti hai aur ho gayi. Row 2 ke paas 2 hai aur 4 chahiye, to chakkar 2 liya. Row 3 ke paas 2 hai aur 1 chahiye. Jawab 2 hai.

**Kyun ye example?** Row 2 ke liye liya gaya chakkar row 3 ke bhi kaam aata hai, to kaam baant liya jaata hai aur koi chakkar do baar nahi ginta.

### Brute force

Chakkar ek-ek karke har covered row par lagao, aur check karo ki sab rows khaali hain ya nahi. 25000 rows aur 25000 chakkar par ye karib 600 million steps hai.

### Optimal

Row tab theek hai jab use cover karne wale chakkaron ki capacity `h[i]` tak pahunche. Row-row chalo. Pehli rows ke liye liye gaye chakkar waise bhi zaroori hain, to unhe rakho aur naye tabhi lo jab `cur < h[i]` ho. Har naya chakkar difference array me `max(l, i)` se `r` tak jaata hai; row `i` se pehle khatam hone wale chakkar chhod do. Pointer `k` kabhi peeche nahi jaata, isliye time `O(n + q)` hai. Jod 32 bits paar kar sakta hai.

## Code likho

Input padho, `fewestTrips` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-first-trips-to-clear-f-run]]

Time complexity O(n + q) hai aur extra space O(n) hai.

Aam galti: Chakkar ko maujooda row me jodna jab wo chakkar aage right se shuru hota hai.

**Agla chakkar tabhi lo jab maujooda position majboor kare.**
