## Samasya

**Har c ke liye linon 1 se c ka sabse kam kul nuksaan batao.**

```text
Input   Output
4       35
2       43
3 1     58
1 8     96
1
4 1
1
1 5
1
2 6
```

Line 1 ek block hai, 4 minute aur 9 rupaye har minute. Baad ki linein is block se pehle ya baad me apni jagah paati hain, jisse 35, 43, 58 aur 96 aate hain.

## Samasya samjho

- Kisaan apni taul ke ant tak ke saare minute ka paisa khota hai.
- Line ke andar kram kabhi nahi badalta.
- Har din `c` tak ki saari linein minute 0 se hoti hain.

> **Note:** Nuksaan pairs par jod hai: agar kisaan `i`, `j` se pehle taula jaata hai to pair `t_i · w_j` jodta hai.

## Hal tak pahuncho

### Example 1: saste kisaan ke peeche mehenga kisaan

Line 1 me (3, 1), (1, 100) hai aur line 2 me (1, 5). Line 2 ke aage wale ka ratio behtar hai, 1/3 ke saamne 5. Par wo pehle jaaye to 100 rupaye wala kisaan ek minute aur rukta hai. Block ki tarah line 1 ka ratio 101/4 hai, 5 se zyada. To line 1 pehle jaati hai: 3 + 400 + 25 = 428. Doosre kram me 5 + 4 + 500 = 509 lagta hai.

**Kyun ye example?** Sirf aage wale kisaan galat line ki taraf ishara karte hain.

### Brute force

Har baar har line aazmao aur saari linon ki jagah yaad rakho. Linein badhne par jagahon ke vectors ki ginti phat jaati hai.

### Optimal

Agar kisaan ka ratio usse pehle wale block se bada hai, to exchange dikhata hai ki unke beech kuch nahi aana chahiye. To unhe jodo, aur stack se dohrao. Ab har line me ratios ghatte hain. Saare blocks ko ratio se sort karo: linein apna kram rakhti hain. Alag linon ke do blocks `min(T1 · W2, T2 · W1)` jodte hain. To nayi line ke liye uska apna nuksaan jodo, aur har block `x` ke liye `W_x` guna bade ratio wale purane blocks ka time aur `T_x` guna baaki ka weight jodo. Ranks par do Fenwick trees dono sums dete hain.

## Code likho

Input padho, `leastLosses` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:spice-scale-new-lanes-least-lo-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: sirf ek baar jodna: naya block usse pehle wale ko bhi hara sakta hai.

**Jo saath rehna chahiye use chipka do; phir azaad sorting ka niyam phir se chalta hai.**
