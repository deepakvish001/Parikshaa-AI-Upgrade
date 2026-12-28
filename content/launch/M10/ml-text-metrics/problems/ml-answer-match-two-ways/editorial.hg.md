## Samasya

**Texts saaf karo, phir accepted answers par bot ko uska best exact mark aur best word F1 do.**

```text
Input                       Output
2                           0 0.666667
2                           0 0.500000
The gate near Platform 5!
gate 5
near the platform-5 gate
1
Five, five, FIVE.
five
```

Case 1 mein `gate 5` ke do words bot ke chaar words se milte hain, isse 2/3 banta hai. Ye doosre accepted answer ke 4/7 se zyada hai, aur kisi mein saare words nahi hain, isliye exact 0 hai.

## Samasya samjho

- Saaf karne ka kram zaroori hai: pehle nishaan, phir articles.
- Nishaan mit jaata hai, isliye `10-30` ek hi word `1030` ban jaata hai.
- Har mark accepted answers mein se best hota hai.

> **Note:** Accepted answers ek hi baat kehne ke alag sahi tareeke hain. Unmein se ek se achha milna kaafi hai, isliye sabse badi value lete hain, mean nahi.

## Hal tak pahuncho

### Example 1: khoya hua bag

Bot: `bag bag counter`. Accepted: `the bag counter two`. Saaf karne ke baad `bag` ek baar aur `counter` ek baar gina jaata hai, yaani 2 common. P = 2/3, R = 2/3, F1 = 2/3.

**Kyun ye example?** Bot `bag` do baar bolta hai par accepted answer mein wo ek baar hai, isliye ek copy ko kuch nahi milta.

### Brute force

Bot ke har word ke liye ek barabar word dhoondho jo abhi khaali ho, aur use kaat do. Ye sahi hai, par har word ke liye list dobara chalti hai.

### Optimal

Dono lists ke words gino. Jo word yahan x baar aur wahan y baar hai, wo min(x, y) jodiyan bana sakta hai, isliye chhoti gintiyon ka jod hi common number hai. Divide karne se pehle khaali lists dekho.

## Code likho

Input padho, `match_scores` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total length) hai aur extra space O(w) hai.

Aam galti: Sets lena. Tab jo bot ek sahi word baar baar bole, use bhi poori precision mil jaati hai.

**Dono taraf ek jaisa saaf karo, repeats ke saath jodiyan gino, best rakho.**
