## Samasya

**Do layer wale network ka loss nikaalo aur har weight aur bias se uska slope.**

```text
Input         Output
1             0.693147
1 1 2 1 1 1   1.000000 -3.000000
2             -1.000000
0             0.000000
0 0           0.000000
0             0.500000
1
-3
0
```

Saari hidden values 0 hone se output 0 hai, chance aadha aur jawab 0, isliye S ka slope 0.5 hai; shared bias 0.5 aur -1.5 jodta hai.

## Samasya samjho

- Loss sirf rows par average hai, isliye 1/n ek baar aata hai aur k kabhi nahi.
- Gradient ka shape uske array jaisa hota hai; shared bias ke liye `(1,)`.
- S ke bade numbers exp ko tod dete hain, jabki loss khud theek size ka rehta hai.

> **Note:** tanh ka slope hai 1 minus uski value ka square, isliye usme se sirf H rakhna kaafi hai.

## Hal tak pahuncho

### Example 1: ek row, do hidden units, ek output

Maano H = (0, 0.6), S ka slope -0.4 aur output ke weights 2 aur 5 hain. H ke slopes -0.8 aur -2 hain. Z ke slopes -0.8 · 1 = -0.8 aur -2 · 0.64 = -1.28 hain. Shared pehle bias ko -2.08 milta hai.

**Kyun ye example?** Isme tanh ka slope aur shared bias ka jodna ek hi line mein dikhta hai.

### Brute force

Ek parameter badlo aur us badlaav ko poore network se guzaaro. Hazaaron parameters par ye hazaaron passes hain.

### Optimal

Ek baar aage jao aur H aur S rakho. S ka slope chance minus jawab hai, n se divide. `W2` ka slope H transpose guna wo hai. Use `W2` transpose se peeche bhejo aur tanh ke slope se guna karo: ye Z ka slope hai. `W1` ka slope X transpose guna wo hai. Har bias un saari jagahon par sum hota hai jahan wo juda tha. Loss ke liye 1 + exp ka safe log lo.

## Code likho

Input padho, `net_slopes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n·m·(d + k)) hai aur extra space O(n·(m + k)) hai.

Aam galti: Shared bias ke liye columns par average lena. Bias un sab ko ek saath hilata hai, isliye unke slopes judte hain.

**Values ek baar aage jaati hain, slopes ek baar peeche aate hain, aur jo phaila tha wo sum hota hai.**
