## Samasya

**Har gate ka sabse jaldi aur sabse late turn nikaalo.**

```text
Input   Output
5 3     1 3
1 3     1 3
2 3     3 4
3 4     4 5
        1 5
```

Gate 1 aur 2, gate 3 se pehle majboor hain, aur gate 4 uske baad. To gate 3 ko turn 3 ya 4 milta hai. Gate 5 par koi rule nahi, wo pehla ya aakhri ho sakta hai.

## Samasya samjho

- "Pehle majboor" me rules ki chain se pahunchne wale gates bhi aate hain.
- Jo gate `g` se na pehle majboor hai na baad, use dono taraf rakh sakte hain.
- Saare turns alag hain, 1 se `n` tak.

> **Note:** Alag gates ke dono numbers alag orders se aa sakte hain.

## Hal tak pahuncho

### Example 1: ek diamond

Rules `1 2`, `1 3`, `2 4`, `3 4` lo. Gate 4 se pehle 1, 2 aur 3 hain, to wo 4th hai. Gate 2 aur 3 aapas me badal sakte hain, to dono turn 2 ya 3 lete hain. Counts jodne par gate 4 ke liye gate 1 do baar gina jaata.

**Kyun ye example?** Upar wale gate tak do raaste hain, isse dikhta hai ki sum nahi, sets chahiye.

### Brute force

Saari permutations aazmao. Ye sirf lagbhag 8 gates tak possible hai.

### Optimal

Saare pehle-majboor gates pehle rakh sakte hain aur baaki free gates `g` ke baad, to sabse jaldi turn us ginti se ek zyada hai. Doosri taraf se `n` minus baad-majboor ginti milti hai. Har gate ke ancestors ka bit set rakho: topological order me `u` ka set aur `u` ka bit `v` me OR karo. Descendants ke liye ulta karo. Ek word me 64 bits hone se ye kaafi tez hai.

## Code likho

Input padho, `turnRange` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:earliest-and-latest-gate-turn-run]]

Time complexity O(n + m + n · m / 64) hai aur extra space O(n^2 / 64) hai.

Aam galti: sabse lambi chain lena, ya rules par counts jodna.

**Partial order me position ki range is se tay hoti hai ki pehle aur baad kya majboor hai.**
