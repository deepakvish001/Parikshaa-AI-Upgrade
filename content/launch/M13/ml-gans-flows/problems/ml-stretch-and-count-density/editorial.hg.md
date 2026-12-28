## Samasya

**Kai invertible layers se guzre kapde ki jagahon par ink ki density ka natural log nikalo.**

```text
Input       Output
1           -3.644730
1 2 2
affine
2 0
0 0.5
1 0
leaky 0.5
3 -0.5
```

Point wapas (1, -2) par jaata hai, jiski log density -4.337877 hai. Ek muda hua coordinate aadha hua tha, usse 0.693147 judta hai.

## Samasya samjho

- `X` mein taiyaar kapde ki jagahen hain, isliye layers aakhri se pehli tak ulti hoti hain.
- Log-determinant forward layer ka hai, isliye wo ghataya jaata hai.
- Leaky layer ka log-determinant har row ke liye alag hota hai.

> **Note:** Ink kabhi khoti nahi. Density matlab jagah ki har unit par ink, isliye sirf jagah ka badalna maayne rakhta hai.

## Hal tak pahuncho

### Example 1: ek khincha hua dhaaga

Ek dimension mein x = 4z + 1 lo aur x = 3 dekho. Tab z = 0.5, aur Gaussian log density -0.918939 - 0.125 = -1.043939 hai. Dhaaga 4 guna lamba hua, isliye log 4 = 1.386294 ghatao. Jawab -2.430233 hai.

**Kyun ye example?** Ek hi number mein direction saaf dikhti hai: lambe dhaage par ink patli hi hogi.

### Brute force

Har point ko akela lo aur har ek ke liye wahi matrix dobara eliminate karo. 1500 points, 20 layers aur 40 numbers par ye mehnga kaam 30,000 baar hota hai.

### Optimal

Poora batch ek array mein rakho. Layers par ulte order mein chalo. Matrix ke liye `b` ghatao, sabhi rows ko right side bana kar ek baar solve karo, aur uska log absolute determinant room mein jodo. Leaky layer mein negative entries ko `s` se divide karo aur har ek ke liye log s jodo. Permutation mein har column ko wapas uski jagah rakho. Ant mein Gaussian log density se room ghatao.

## Code likho

Input padho, `log_density` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(L d^3 + n L d^2) hai aur extra space O(n d) hai.

Aam galti: Pehle determinant nikalna aur phir uska log lena. Chhoti entries wali 40 by 40 matrix ka determinant float mein 0 ban jaata hai.

**Jagah ke liye peeche jao, aur aage ke raaste ne jo room banaya uska hisaab chukao.**
