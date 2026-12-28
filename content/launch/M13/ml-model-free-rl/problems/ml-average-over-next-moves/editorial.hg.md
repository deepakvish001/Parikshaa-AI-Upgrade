## Samasya

**Player apne hi agle cards par average le to kaunse scores seekhta hai, aur phir kaise khelega?**

```text
Input         Output
1             2.000000 0.000000 1.647500
2 3 3         0.000000 3.000000 0.000000
0.5 0.9 0.3   0.800000 0.100000 0.100000
1 1 1         0.150000 0.850000 0.000000
1 1 0
0 0 4 1
1 1 6 -1
0 2 1 1
```

Situation 1 is player ke liye 2.55 ki hai, 3 ki nahi, kyunki wo 15 percent baar kamzor card khelta hai.

## Samasya samjho

- Jo card allowed nahi uska koi hissa nahi, aur table mein uske 0 ka koi matlab nahi.
- Best cards ko dono hisson se milta hai.
- Aadat har row par dobara nikalti hai, kyunki scores badal chuke hain.

> **Note:** Tie se average kabhi nahi badalta, kyunki barabar cards ke scores barabar hain. Par return hone wali aadat badalti hai, aur wahin chhoot kaam aati hai.

## Hal tak pahuncho

### Example 1: ek situation jisme ek card allowed nahi

Card 0 aur 1 allowed hain, scores -4 aur -2, card 2 allowed nahi aur uska score 0 hai, eps 0.5 hai. Har allowed card ko 0.25 milta hai, aur best card 1 ko 0.5 aur. Chances 0.25, 0.75 aur 0 hain, aur average -1 - 1.5 = -2.5 hai.

**Kyun ye example?** 0 ko sabse uncha score maante to koi best card hi na bachta, aur aadhe chances kho jaate.

### Brute force

Ek ek card ka chance banao aur chance guna score jodo. 20 cards ke saath har row par ye chhota kaam hai.

### Optimal

Situation ki aadat ke liye ek helper likho: `eps` bata allowed cards ki ginti, plus `1 - eps` bata best cards ki ginti. Har row par `z` mein chance guna score ka sum lo, ya game khatam ho to kuch nahi, aur ek score khiskao. Ant mein har situation ke liye helper bulao.

## Code likho

Input padho, `learn_cards` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n C) hai aur extra space O(R C) hai.

Aam galti: Scores ko `==` se milana. Ek step mein 1.9 aur do steps mein 1.9 aakhri digit mein alag ho sakte hain, aur tab poora hissa ek hi card le jaata hai.

**Agle card ka intezaar mat karo; jaise khelte ho us par average lo.**
