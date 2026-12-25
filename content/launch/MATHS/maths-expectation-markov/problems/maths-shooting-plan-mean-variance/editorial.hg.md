## Samasya

**Total shooting time ka average aur variance nikalo.**

```text
Input      Output
4 4        15 9
2 4 10 6
1 2 1
1 3 1
2 4 1
3 4 1
```

Scene 4 ant hai. Scene 2 aur 3 sirf wahin jaate hain, to unka bacha time 10 aur 16 tay hai. Scene 1 me 2 judte hain aur wo dono me se ek chunta hai, to time 12 ya 18 hai, average 15 aur variance 9.

## Samasya samjho

- Follow-up `a b w` ko `a` ke saare follow-ups me se `w` ke anupaat me chuna jaata hai.
- `T` har shoot hue scene ke minute ginta hai, dono sire bhi.
- Variance average ke aas-paas ka failaav naapta hai; jab sirf ek hi total possible ho to 0 hota hai.

> **Note:** Graph me cycle nahi hai, par labels mile-jule hain. Pehle aisa order nikalo jisme har follow-up aage jaye.

## Hal tak pahuncho

### Example 1: alag lambai ki do branches

Scene 1 me 4 minute lagte hain aur wo scene 2 (1 minute) ya scene 3 (7 minute) par weight 2 aur 1 se jaata hai, aur dono scene 4 (0 minute) par. Totals 5 hain probability 2/3 se aur 11 probability 1/3 se. Average 7 hai. Squares ka average 25 guna 2/3 plus 121 guna 1/3 yaani 57 hai, aur 57 minus 49, 8 hai.

**Kyun ye example?** Weights barabar nahi hain, to dono branches ka seedha average galat hota.

### Brute force

Scenes ka har possible order chalo aur results jodo. Chhote forks ki chain me lagbhag 2 ki power 10000 orders hote hain.

### Optimal

Maan lo `R(v)` scene `v` se ant tak ka time hai. Agla chunav beete hue par depend nahi karta, to `E[R(v)] = t + sum p E[R(u)]`. Square `(t + R(u))^2` kholne par `E[R(v)^2] = t^2 + 2 t sum p E[R(u)] + sum p E[R(u)^2]` milta hai. Dono is baat se aate hain ki averages jud jaate hain. Values ko ulte topological order me bharo, prime modulo inverses ke saath. Variance `E[R(1)^2] - E[R(1)]^2` hai.

## Code likho

Input padho, `shootStats` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-shooting-plan-mean-varia-run]]

Time complexity O(n log P + m) hai aur extra space O(n + m) hai.

Aam galti: sirf children ke variance jodna. Children ke averages ka fark bhi failaav ka hissa hai.

**Variance ke liye average ke saath square ka average bhi saath le chalo.**
