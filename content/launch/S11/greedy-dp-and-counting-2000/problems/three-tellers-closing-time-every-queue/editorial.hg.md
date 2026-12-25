## Samasya

**Saari `m^n` queues par teeno tellers ka closing time jodo.**

```text
Input   Output
4 2     42
```

4 customers aur times 1 ya 2 par 16 queues ke closing times ka sum 42 hai.

## Samasya samjho

- Line me customers ka kram wahi rehta hai.
- Har customer pehle free hone wale teller ke paas jaata hai; barabar me kaun, isse farak nahi.
- Har customer ka time 1 se `m` tak kuch bhi ho sakta hai.

> **Note:** Tellers ke loads bade ho sakte hain, par sabse chhote se upar ke do extra load kabhi `m` se zyada nahi hote.

## Hal tak pahuncho

### Example 1: state ka ek step

Extra loads `a = 2`, `b = 5` hain. 4 length wala customer free teller ko jaata hai, uska load 4. Sabse chhota load 2 hai, to 2 minute beette hain aur naye extras 2 aur 3 hain.

**Kyun ye example?** Isse range `a < x ≤ b` dikhti hai, jahan `a` time beetta hai.

### Brute force

Har queue chalao. `m = 100`, `n = 300` par 100^300 queues hain.

### Optimal

State jodi `(a, b)` hai. Closing time = saare steps me beeta time plus ant me `b`. Ek step me `min(x, a)` beetta hai, aur saare `x` par uska sum sirf `a` par nirbhar hai, to use state ki queues ki ginti se guna karo. Counts ke liye: `x ≤ a` se `(a−x, b−x)`, farak `b−a` wahi. `a < x ≤ b` se `(x−a, b−a)`. `x > b` se `(b−a, x−a)`. Teeno ek diagonal `b−a` ka suffix, total ya prefix hain, to har nayi state O(1) me.

## Code likho

Input padho, `totalClosing` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:three-tellers-closing-time-eve-run]]

Time complexity O(n · m^2) hai aur extra space O(m^2) hai.

Aam galti: teeno loads khud rakhna, ya har state se har `x` aazmana.

**Greedy load balancing me sirf loads ke farak matter karte hain.**
