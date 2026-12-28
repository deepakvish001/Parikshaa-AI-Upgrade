## Samasya

**Engine ka matrix product aise likho ki dono pages ko apne slopes milein, vectors aur shared sheets ke saath bhi.**

```text
Input         Output
1             2 1 3
0 0           12 23 37
2 1 2         2 1 2
2 3           -1 1
2 2 3         2 2 3
1 0 2 0 1 1   2 4 -2 3 6 -3
1 3           1 3
10 20 30      1 2 -1
2 1 3
1 2 -1
```

Row `2 3` `b` ki do rows se mili. Seed `1 2 -1` se `a` ko -1 aur 1 milta hai, aur `b` ki rows ko seed ka 2 aur 3 guna.

## Samasya samjho

- Bias ki row product ki saari rows par phailti hai; taiyaar `+` uska slope wapas modta hai.
- Shuru ke slopes `old` jawab mein rehte hain, kyunki push jodta hai.
- 1-D page se bane result mein ek axis kam hota hai.

> **Note:** Do rules ratne ki zaroorat nahi. `A` ki row i ka cell result ki sirf row i ko chhoota hai, har column mein ek baar. Yahi ek vaakya poora formula hai.

## Hal tak pahuncho

### Example 1: do pots ki mitti aur glaze

Ek pot ko 2 kg mitti aur 1 glaze chahiye, isliye `a = [2, 1]`. Do dukaanon ke daam: `b = [[30, 40], [50, 20]]`. Bill 110 aur 100 hain. Agar sirf dukaan do ka bill gina jaaye to seed `[0, 1]` hai. Tab `a` ko `[40, 20]` milta hai, dukaan do ke daam, aur `b` ko `[[0, 2], [0, 1]]`, dukaan do ke column mein maatra.

**Kyun ye example?** Har slope ko daam ya maatra ki tarah padh sakte ho, isliye galat turn turant dikh jaata hai.

### Brute force

Row, andar ki jagah aur column ke saare triples par chalo aur har product ko baant do. 255 rows, 260 andar ki jagah aur 258 columns par ye 17 million steps hain, har ek mein teen updates.

### Optimal

Sum ko cell ke hisaab se dekho. `A` ke cell ke liye wo `S` ki ek row aur `B` ki ek row par chalta hai, yaani `S @ B.T`. `B` ke cell ke liye `A` ke ek column aur `S` ke ek column par, yaani `A.T @ S`. 1-D page ko pehle ek row ya ek column maano, phir hissa value ki shape mein wapas rakho.

## Code likho

Input padho, `matmul` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m * k * p) hai aur extra space O(m * k + k * p) hai.

Aam galti: Sirf square pages se test karna. Wahan `B @ S` aur `S @ B` ki shape sahi hoti hai aur numbers galat.

**Har hissa slope aur doosre page ka product hai, aise turn kiya hua ki shapes baith jaayein.**
