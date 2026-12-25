## Samasya

**Wo ordered pairs `(a, b)` gino jinme pressure kabhi 0 se neeche nahi jaata.**

```text
Input    Output
4 2      7
1 2 -2
2 3 3
3 4 -4
```

Junction 4 se pehli pipe ke baad 2 - 4 = -2 bachta hai, to 4 se kuch nahi chalta. Junction 1 bhi 4 tak nahi pahunchta. Baaki 7 ordered pairs chalte hain.

## Samasya samjho

- Pressure `s` se shuru hota hai aur pipe dar pipe badalta hai.
- Ek baar bhi negative hua to fail, chahe aage ki pipes theek kar dein.
- Jawab me disha maayne rakhti hai, pipe ke `w` me nahi.

> **Note:** Jis junction ka beech tak ka raasta fail hota hai, uske aage wale junction ka raasta chal sakta hai, kyunki us taraf se booster pehle aata hai.

## Hal tak pahuncho

### Example 1: ek booster aur ek bada loss

Line `a`, `c`, `b` lo, `s = 1`, pipe `a-c` `+3` aur pipe `c-b` `-4`. `a` se: 4, phir 0, to chalta hai. `b` se: 1 - 4 turant negative. To pair sirf ek disha me chalta hai.

**Kyun ye example?** Wahi do pipes ek order me pass aur doosre me fail hoti hain.

### Brute force

Har junction se pressure lekar ghoomo aur negative hone se pehle ruko. Boosters paani chalta rakhein to ye 1.6 billion steps hain.

### Optimal

Har raaste ko centroid `c` par kaato. Bahar wala, `c` se `b`: sum aur sabse neeche prefix rakho; `c` par `-lowest` pressure chahiye. Andar wala, `a` se `c`: ise `c` se badhao aur nayi pipe aage jodo: `low = min(0, w + low)`. `s + low ≥ 0` ho to chalta hai aur `s + sum` lekar pahunchta hai. Sorted list se har need ko milne wale arrivals gino, ek hi branch ke pairs ghatao, `c` ka khud se wala 1 hatao, aur recurse karo.

## Code likho

Input padho, `count_pairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:pressure-never-runs-out-pairs-run]]

Time complexity O(n log² n) hai aur extra space O(n) hai.

Aam galti: dono dishaon ke liye ek hi lowest prefix use karna, ya andar ka raasta pehli baar fail hote hi poori branch chhod dena.

**Floor wala raasta har arm ke do numbers ban jaata hai: kya pahunchta hai, aur kya chahiye.**
