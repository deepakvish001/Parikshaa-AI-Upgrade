## Samasya

**Square ke andar aur har rule ki allowed taraf wale poore number points gino.**

```text
Input    Output
4 5      48
0 -1 0
1 1 6
0 1 4
-1 1 8
```

Column dar column ginti 4, phir saat baar 5, phir 4, 3 aur 2 hai, jod 48.

## Samasya samjho

- `b > 0` wala rule kehta hai `y ≤ (c − a·x) / b`, yaani chhat.
- `b < 0` wala rule farsh hai, aur `b = 0` wala sirf `x` ko limit karta hai.
- Site khud ek aur farsh aur ek aur chhat hai.

> **Note:** Chhat U aur farsh L wale column me ginti floor(U) − ceil(L) + 1 hai, aur L ≤ U ho to ye kabhi 0 se kam nahi hoti.

## Hal tak pahuncho

### Example 1: do tirche rules

W = 10, rules y ≤ x, x + y ≤ 4 aur y ≥ 0 lo. x = 0 se 2 tak chhat y = x hai, to 1, 2 aur 3 points. x = 3 se chhat 4 − x hai, to x = 3 aur 4 par 2 aur 1 points. Kul 9.

**Kyun ye example?** Isse chhat ki line ka ek badlav aur khatam hote columns dikhte hain.

### Brute force

Har point check karo ya har column par chalo. W = 10^9 par 2 billion columns hain.

### Optimal

Har farsh ko ulta kar do, to farsh aur chhat dono me "sabse neechi line rakho" ban jaata hai. Lines ko slope se sort karo aur stack me har line ke saath wo pehla poora x rakho jahan se wo sabse neechi hai. Dono stacks par saath chalo. Ek tukde me U(x) − L(x) seedhi line hai, to ek division se wo columns milte hain jahan ye negative nahi. Unke liye ginti width plus floor((p·x + q) / d) ke do sums hai, aur floor sum har ek ko logarithmic time me karta hai.

## Code likho

Input padho, `countPegs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:count-marking-pegs-inside-setb-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: un columns par bhi formula jodna jahan farsh chhat se upar hai, ya zero ki taraf round karne wala division lagana.

**Lines ke neeche ke points envelope ke tukdon se gino, columns se nahi.**
