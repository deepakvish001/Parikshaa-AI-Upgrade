## Samasya

**`t` seconds baad robot ka cell, direction aur turns ki ginti batao.**

```text
Input   Output
2 3 5   1 3 N 3
S.*
...
```

Robot do baar east chal kar pad par aata hai, to switch ab left dikhata hai. Phir wo walls aur kinaron par ghoomta hai, aur har turn switch ko dobara flip karta hai.

## Samasya samjho

- Switch do tareeke se badalta hai: turn ke baad aur pad par aane par.
- Turn me poora ek second lagta hai aur robot usi cell me rehta hai.
- `t` 0 ho sakta hai, tab kuch nahi hota.

> **Note:** Aage kya hoga ye sirf cell, direction aur switch par depend karta hai. Ab tak kitne turns hue, isse aage kuch nahi badalta.

## Hal tak pahuncho

### Example 1: chhota floor jiska rasta repeat hota hai

Ek khaali cell lo jiske chaaron taraf wall hai aur `t = 5`. Robot right ghoom kar south, left ghoom kar east, phir south, phir east, phir south dekhta hai. 5 seconds baad muh south hai aur turns 5 hain. State har 2 seconds me repeat hoti hai.

**Kyun ye example?** Isse sabse chhota cycle dikhta hai aur ye ki turns har round me kaise judte hain.

### Brute force

Pehla idea har second chalana hai, par `t` 10^18 tak jata hai, to ye kabhi khatam nahi hoga. Ek slow par sahi tareeka jump doubling hai: har state ke liye likho ki 1 second baad wo kahan hai aur kitne turns hue. Aise do jumps jodkar 2 second, phir 4, 8 aur aage banao, aur `t` ke bits wale jumps lagao. Isme O(R · C · log t) time lagta hai.

### Optimal

States zyada se zyada `R·C·8` hain, lagbhag 320000. Simulate karo aur har state ke liye pehla second, aur har second tak ke turns save karo. Jab state repeat ho, us pehle second se aage ka hissa cycle hai. `t` me se wo pehla second ghatao, cycle ki lambai se divide karo, poore rounds ke turns jodo, aur bache seconds history se padho.

## Code likho

Input padho, `robotReport` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:floor-robot-with-two-turns-run]]

Time complexity O(R · C) hai aur extra space O(R · C) hai.

Aam galti: switch ko state me na rakhna, ya maanna ki cycle second 0 se shuru hota hai. Aksar kuch seconds sirf ek baar hote hain.

**Poori state pehchano, to bahut bade steps ek chhote cycle me badal jaate hain.**
