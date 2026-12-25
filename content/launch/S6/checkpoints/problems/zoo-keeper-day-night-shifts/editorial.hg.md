## Samasya

**Rules ke saath saare jobs khatam karne ke liye kam se kam shifts batao.**

```text
Input   Output
5 4     4
NDDNN
1 2
2 3
3 4
1 5
```

Job 1 shift 2 me, jobs 2 aur 3 shift 3 me, job 4 shift 4 me aur job 5 shift 2 me. To 4 shifts.

## Samasya samjho

- Rule se jude same kind ke jobs ek shift me ho sakte hain.
- Odd shifts day hain aur even shifts night.
- Rules ka circle kaam ko namumkin karta hai.

> **Note:** Har job jaldi se jaldi karna kabhi nuksaan nahi karta, kyunki shift par koi limit nahi.

## Hal tak pahuncho

### Example 1: chhoti chain

Line me DND jobs lo. Job 1 shift 1, job 2 ka kind badla to shift 2, job 3 phir badla to shift 3.

**Kyun ye example?** Isse dikhta hai ki sirf kind badalne par nayi shift lagti hai.

### Brute force

Shifts ek ek karke chalao aur ready jobs dhoondhne ke liye saare jobs dekho. Lambi alternating chain me 50000 shifts, har ek par poora scan.

### Optimal

Har job ke liye bache rules gino. Jin par koi nahi unse shuru karo. Rule u se v par v ko kind same ho to shift[u], alag ho to shift[u] + 1 chahiye. Sabse bada rakho. Koi job kabhi free na ho to circle hai.

## Code likho

Input padho, `fewestShifts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:zoo-keeper-day-night-shifts-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: har rule par ek shift jodna, ya circle bhool jaana.

**DAG me sabse lamba path, jahan edge ka weight 0 ya 1 hai.**
