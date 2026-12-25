## Samasya

**Har range add ke baad rollers ka sabse lamba run dhoondho jisme har step paar ho sake aur zyada se zyada ek step chadhai ho.**

```text
Input       Output
5 4 2       3
5 4 6 3 2   5
3 3 1       4
1 2 2       4
5 5 9
2 4 -1
```

Roller 3 ko 1 uthane ke baad heights 5 4 7 3 2 hain. 4 se 7 wala step 3 chadhta hai, jo `P = 2` se zyada hai, to wahan belt toot jaata hai.

## Samasya samjho

- Safar sirf padosiyon ke difference par tika hai, heights par nahi.
- Rollers `l..r` me `x` jodne se block ke andar ke saare differences waise hi rehte hain.
- Jawab rollers ginta hai, jo steps se ek zyada hai.

> **Note:** Theek `P` ka rise dhakke se ho jaata hai, aur flat step free hai.

## Hal tak pahuncho

### Example 1: `P = 1` wala chhota belt

Heights 4, 5, 3, 4. Steps hain 1 upar, 2 neeche, 1 upar: yaani push, free, push. Ek dhakke wala sabse achha run pehle do steps hain, ya aakhri do. To 3 rollers.

**Kyun ye example?** Do dhakke ke beech ek free step hai, to runs overlap karte hain lekin jud nahi sakte.

### Brute force

Badlaav lagao aur har sawaal par poora belt scan karo. Kharch `n · q`, yaani 400 million steps.

### Optimal

Differences `d[i] = h[i+1] − h[i]` rakho. `l..r` ka badlaav `l` se pehle wale difference me `x` jodta hai aur `r` ke baad wale se `x` ghatata hai, agar wo hain. Differences par segment tree banao. Node me lambai, bina dhakke aur zyada se zyada ek dhakke wala sabse lamba prefix, suffix ke liye bhi wahi, aur andar ka best run rakho. Beech paar karne wala best run ek dhakke wale suffix aur free prefix se banta hai, ya iska ulta. Prefix right child me tabhi jaata hai jab wo poora left child dhak le, aur wahan dhakka milega ya nahi ye isse tay hota hai ki left ne pehle use kiya hai ya nahi. Root se jawab milta hai.

## Code likho

Input padho, `longestRolls` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:longest-roll-with-one-push-run]]

Time complexity O(n + q log n) hai aur extra space O(n) hai.

Aam galti: ek dhakke wale suffix ko ek dhakke wale prefix se jod dena.

**Range add sirf do padosi differences badalta hai.**
