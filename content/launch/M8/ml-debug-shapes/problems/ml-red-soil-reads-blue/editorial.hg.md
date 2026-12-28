## Samasya

**Us function ko theek karo jo camera ki photos ko un planes mein badalta hai jin par model train hua tha.**

```text
Input                 Output
1                     1 3 1 2
1 1 2                 0.60000000 1.00000000
0.5 0.4 0.2           0.00000000 -1.00000000
0.5 0.2 0.1           0.00000000 -2.00000000
51 102 204 0 51 255
```

Red value 204 poore 255 ka 0.8 hai, aur red ke apne mean 0.5 aur failaav 0.5 ke saath wo 0.6 banti hai.

## Samasya samjho

- Camera blue, green, red deta hai; dono lists mein red, green, blue hai.
- Result mein colour axis doosri jagah hai, red plane sabse pehle.
- Green dono order mein beech mein hai, isliye wo galti kabhi nahi dikha sakta.

> **Note:** Shape kisi axis ke andar ke order ke baare mein kuch nahi batati. Dono order ka size 3 hai, isliye koi error nahi aa sakta.

## Hal tak pahuncho

### Example 1: ek eent ke rang ka pixel

Blue 0, green 51, red 255 lo, means 0.6, 0.2, 0.1 aur saare failaav 0.1. Red deta hai (1 - 0.6) / 0.1 = 4. Mila hua program blue ka mean leta hai aur 9 paata hai. Green dono mein 0 hai.

**Kyun ye example?** Ek pixel kaafi hai, kyunki har pixel wahi galti karta hai.

### Brute force

Photos, teen colours aur pixels par loop chalao aur har value ko akele scale karo. Ye sahi hai, bas Python mein dheema.

### Optimal

Mila hua code pehle scale karta hai aur colours ko baad mein ulta karta hai. Tab planes sahi order mein khade hote hain par ek doosre ka mean aur failaav uthaye hote hain. Aakhri axis ko scale se pehle ulta karo. Ab dono taraf red, green, blue hai aur aakhri axis par jodi sahi banti hai. Phir transpose se us axis ko doosri jagah le jao. `mean` aur `std` ko ulta karke planes ka baad wala ulatna rakhna bhi chalta hai.

## Code likho

Input padho, `prepare_photos` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(b · h · w) hai aur extra space O(b · h · w) hai.

Aam galti: Sirf mean ko ulta karna, ya planes ko ulta karna chhod dena: dono aadhi hi marammat hain.

**Size 3 wali har axis ka order bolo, har minus aur har division ke dono taraf.**
