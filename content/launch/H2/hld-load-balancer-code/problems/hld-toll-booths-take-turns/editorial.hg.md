## Samasya

**Har car ko wo booth do jiski baari hai, aur row badalte hue bhi baari sahi rakho.**

```text
Input     Output
9         a
open a    b
open b    c
open c    b
car       c
car
close a
car
car
car
```

`a` aur `b` pehli 2 cars lete hain, isliye baari `c` par hai. `a` band hota hai to `c` place 2 se place 1 par aata hai, aur baari ko uske saath jaana hai. Agli cars `c`, `b` aur `c` par jaati hain.

## Samasya samjho

- Baari booth ki hoti hai, list ki jagah ki nahi.
- Naya booth kisi ki baari nahi leta, sirf khaali row me use baari milti hai.
- `wait` ek normal jawab hai: jis balancer ke paas server nahi, use ye batana chahiye, crash nahi hona.

> **Note:** Baari car ke turant baad hilti hai, agli car aane par nahi. In 2 cars ke beech khulne wala booth ye fark dikhata hai.

## Hal tak pahuncho

### Example 1: baari abhi ghoomkar aayi hai

Row `x y` hai. Cars `x` aur `y` par jaati hain, aur baari phir `x` par hai. Ab `z` khulta hai: row `x y z` hai. Agli cars `x`, `y`, `z` par jaati hain. Index 2 par hi khada rehta, end se bahar, to `z` ko `x` se pehle car milti.

**Kyun ye example?** Row kabhi na badle to kai galat code sahi lagte hain. Galat pal par ek aur booth unhe pakad leta hai.

### Brute force

Har booth ko uske baad wala booth yaad rakhne do. Is ring ko index nahi chahiye, par booth band karne ke liye uske pehle wale ko dhoondhna padta hai.

### Optimal

Row ko list aur baari ko index ki tarah rakho. `send` booth padhta hai aur index ko `% len` se aage badhata hai. `close` booth nikalta hai, booth baari se pehle tha to index me se 1 ghatata hai, aur index end se bahar ho to use 0 karta hai. Baari wala booth hi band hua, to agla booth pehle hi uski jagah khisak chuka hai.

## Code likho

Ek `Booths` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) per car, O(n) per open or close hai aur extra space O(n) hai.

Aam galti: List badalna aur index bhool jaana. Crash kuch nahi hota; bas har deploy par kisi server ki baari chhoot jaati hai, aur koi alarm nahi bajta.

**Round robin tab tak aasaan hai jab tak list na badle, isliye pehle tay karo ki har badlaav ke baad baari kahan hai.**
