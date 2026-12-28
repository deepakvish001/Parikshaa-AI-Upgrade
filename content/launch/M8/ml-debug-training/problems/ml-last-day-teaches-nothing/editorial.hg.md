## Samasya

**Roz seekhne wale loop ko theek karo taaki har din ka step usi din ka gradient use kare.**

```text
Input   Output
1       0.268941
2 1 1   0.693147 1.313262
0
1
2 1
1
1 0
```

Din 1 weight ko 0 se 1 karta hai, isliye din 2 ka loss 1.313262 hona chahiye. Mile hue program mein din 2 par bhi weight 0 hai, aur loss 0.693147 do baar aata hai.

## Samasya samjho

- Din ka loss din ke step se pehle likha jaata hai.
- Har din apni trains ki ginti se divide karta hai.
- Gradient unhi scores se banta hai jinse loss bana.

> **Note:** Ek step late aane wale gradients bhi lagbhag neeche ki taraf hi le jaate hain, isliye loss girta hai aur koi dhyaan nahi deta. Yahi tab hota hai jab kai machines ek model ko bina ek doosre ka intezaar kiye train karti hain.

## Hal tak pahuncho

### Example 1: do din, ek feature

Weight 0 hai aur rate 2. Din 1 par x = 1 aur label 1: chance 0.5, gradient -0.5, weight 1. Din 2 par x = 1 aur label 0: chance 0.731, gradient 0.731, weight 1 - 1.462 = -0.462. Late program din 2 ke ant par 1 par hota.

**Kyun ye example?** Ulte din turant dikha dete hain ki kiska gradient laga.

### Brute force

Har din ki trains par seedhe loops, slopes jodo aur din khatam hone par weights badlo. Kaam utna hi hai, bas NumPy ke bina.

### Optimal

Loop ko ek din par test karo: weights hilne chahiye. Wo nahi hilte, kyunki step `grad` ko tab padhta hai jab usme shuru ke zeros hain. Din ka gradient ek line baad banta hai aur agle din ka intezaar karta hai. Dono lines badal do: pehle gradient, phir step.

## Code likho

Input padho, `learn_by_day` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(d · all trains) hai aur extra space O(k + d) hai.

Aam galti: Loop ke baad ek aur step jod dena. Tab koi din nahi chhootta, par har gradient ab bhi ek din late hai.

**Score, loss, gradient, step: isi kram mein, har batch ke liye.**
