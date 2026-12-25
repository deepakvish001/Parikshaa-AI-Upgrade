## Samasya

**Har title ke liye wo rows gino jisme uski saari copies saath-saath nahi hain.**

```text
Input   Output
3       6 0 0
2 1 1
```

Kul 4!/2! = 12 rows hain. Title 1 ko ek block banao to 3 cheezein bachti hain, 3! = 6 rows. 12 - 6 = 6.

## Samasya samjho

- Ek title ki copies me farak nahi dikhta, isliye row sirf titles ka sequence hai.
- Saath ka matlab ek block, beech me kuch nahi.
- Ek copy wala title kabhi bikharta nahi.

> **Note:** Jawab modulo 1000000007 chahiye, isliye divide ki jagah inverse use hota hai.

## Hal tak pahuncho

### Example 1: do titles, teen aur ek

Copies 3 aur 1 lo. Saari rows 4!/3! = 4 hain. Title 1 block ho to 2 cheezein: 2 rows, to 4 - 2 = 2 rows me wo bikhra hai.

**Kyun ye example?** Dono gintiyan itni chhoti hain ki likh sakte ho: aaab, aaba, abaa, baaa.

### Brute force

Har row banao aur har title check karo. 200000 books par rows ki ginti me hi lakhon digits hote hain.

### Optimal

Ek jaisi copies ki adla-badli se kuch nahi badalta, to saari rows S!/(c1!·...·ck!) hain. Title j ki copies ko ek block me chipka do. Ab S - cj + 1 cheezein hain, aur barabar copies sirf baaki titles ki hain, to (S - cj + 1)! ko unke factorials se divide karo. j saath wali har row inme se theek ek se milti hai, isliye ghatane par bikhri rows bachti hain. Saare inverse factorials ka product ek baar banao, aur title j ko bahar nikalne ke liye cj! se multiply karo.

## Code likho

Input padho, `splitRows` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-library-shelf-copies-spl-run]]

Time complexity O(S + k) hai aur extra space O(S) hai.

Aam galti: har title ke liye product dobara banana. Linear solution quadratic ho jata hai.

**Sab gino, phir wo hatao jisme group chipak kar ek ban gaya ho.**
