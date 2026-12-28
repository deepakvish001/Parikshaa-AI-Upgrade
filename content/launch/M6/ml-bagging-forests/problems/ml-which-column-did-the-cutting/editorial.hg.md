## Samasya

**Saare splits ne jo variance girayi, use har tree mein columns ke beech baanto aur mean lo.**

```text
Input          Output
1              0.66666667 0.33333333
4 2 1
1 1
1 9
9 5
9 9
0 6 10 50
2 1 1 0
5
0 1 -1 -1 -1
5 5 0 0 0
1 3 -1 -1 -1
2 4 -1 -1 -1
```

Root column 0 se variance 18 mein se 12 hata deta hai, aur doosra cut column 1 se bache hue 6.

## Samasya samjho

- Teen baar nikli row ka weight 3 hai, aur jo nahi nikli uska 0.
- Hissa $W_v / W_{\text{root}}$ ki wajah se root ke paas ka cut kuch hi rows wale cut se zyada keemti hai.
- Har tree ki ek awaaz hai: uske sums mean se pehle hi bhaag diye jaate hain.

> **Note:** Ye numbers sirf training rows se aate hain. Jis column mein bahut alag values hon use kaatne ke bahut mauke milte hain, isliye wo kismat se bhi credit jama kar sakta hai.

## Hal tak pahuncho

### Example 1: ek chhota tree

Bills 2, 2, 6 aur draw 1, 2, 1 se chaar rows bante hain 2, 2, 2, 6: mean 3, variance 3. Ek cut 6 ko akela karta hai, dono taraf variance 0 hai, isliye giraavat 3 hai. Yahi akela cut hai, isliye uske column ko 3/3 = 1 milta hai. Saath mein doosra tree sirf ek leaf hota to credit 1/2 hota.

**Kyun ye example?** Isme variance ke andar dohraav dikhta hai, aur aisa tree bhi jo kuch nahi deta par gina jaata hai.

### Brute force

Nikli hui rows likho aur node dar node list baanto, har jagah variance shuru se. Ye har tree mein lagbhag n guna depth steps hain, dheeme Python mein, aur har level par lambi lists copy hoti hain.

### Optimal

Saari rows ko ek ek level neeche le jao aur grouped sum se har count us node mein jodo jahan row khadi hai. Isse har node ka size $W$ aur bills ka sum $S$ milta hai, numbering kaisi bhi ho. Kyunki $W \cdot \text{Var}$ squares ka sum minus $S^2 / W$ hai, split mein squares kat jaate hain, aur giraavat $(S_l^2/W_l + S_r^2/W_r - S_v^2/W_v) / W_{\text{root}}$ hai. Giraavat ko column se jodo, total se bhaag do, aur mean lo.

## Code likho

Input padho, `cut_credit` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(B · (n · depth + m)) hai aur extra space O(n + m) hai.

Aam galti: Har row ko ek baar ginna. Count 0 wali rows tree ne dekhi hi nahi, isliye unse koi variance nahi badalna chahiye.

**Credit ye hai ki cut ne kitni gadbad hatayi, utni hi rows ke liye jitni uske paas sach mein thi.**
