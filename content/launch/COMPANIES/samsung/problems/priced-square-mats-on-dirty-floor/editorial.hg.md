## Samasya

**Saare daag bina overlap wale square mats se sabse kam daam me dhako, ya -1 batao.**

```text
Input    Output
2        10
5 12 0
.x
x.
```

Do daag diagonal par hain. Side 1 ke do mats 10 ke hain. Side 2 ka mat dono dhakta hai par 12 ka hai, to 10 jeetta hai.

## Samasya samjho

- Mat saaf tile dhak sakta hai, pillar kabhi nahi.
- Mats ek dusre par nahi chadhte, aur har size ka apna daam hai.
- Daam 0 ka matlab wo size khareed nahi sakte.

> **Note:** Sabse sasta mat lene se kul daam sasta nahi hota, aur sabse bada mat pehle rakhna bhi safe nahi. Saare asli choices try karne padte hain.

## Hal tak pahuncho

### Example 1: daag ka do by do block

2 by 2 floor lo, sab daag, daam 3, 10 aur 20. Chaar chhote mats 12 ke. Side 2 ka ek mat 10 ka. Jawab 10 hai.

**Kyun ye example?** Yahan bada mat jeetta hai jabki chhota bahut sasta hai, to dono choices milana zaroori hai.

### Brute force

Pehla bina dhaka daag lo, use dhakne wala har mat try karo, aur recursion karo. Sahi hai, par 8 by 8 daag wale floor par layouts billions se bhi kahin zyada hain.

### Optimal

Tiles ko row by row dekho. Jo tile mat ke neeche hai use chhodo. Warna ya to use khaali chhodo, agar daag nahi hai, ya uske top-left kone se mat shuru karo. Aage ka jawab sirf tile aur is baat par depend karta hai ki har column aur kitni rows tak dhaka hai. Same profile wale do layouts ka aage ka best same hai, to use store karo.

## Code likho

Input padho, `cheapestMats` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:priced-square-mats-on-dirty-fl-run]]

Time complexity O(N^2 · 4^N) states at most, far fewer in practice hai aur extra space O(N^2 · 4^N) hai.

Aam galti: mat tabhi rakhna jab uski top-left tile par daag ho. Kabhi mat ko daag ke left ya upar wali saaf tile se shuru karna padta hai.

**Grid search me bhari hui jagah ki boundary yaad rakho, ye nahi ki kaise bhari.**
