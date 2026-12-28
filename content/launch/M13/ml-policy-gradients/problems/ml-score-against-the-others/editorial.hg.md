## Samasya

**Har slogan ko uske stall ke baaki slogans se milao aur usse loss aur saare scores ke liye uska slope banao.**

```text
Input          Output
1              0.202733
4 1 2          3.000000 -1.500000 -1.500000 0.000000
7 3.0          -0.500000 0.500000
0              -0.125000 0.125000
1              -0.250000 0.250000
0.0 0.0        0.000000 0.000000
7 0.0
1
1
0.0 1.098612
7 0.0
1
1
0.0 0.0
2 5.0
0
1
1.0 0.0
```

Sirf stall 7 gina jaata hai. Advantages 3, -1.5 aur -1.5 ko 3 se divide karte hain, aur har ek token ke one-hot minus chances ko guna karta hai, minus sign ke saath.

## Samasya samjho

- Ek stall ke advantages ka jod hamesha 0 hota hai.
- Stall ek hi baar gina jaata hai, chaahe uske do slogans hon ya do sau.
- Mask 0 wali jagah par koi bhi token aur koi bhi scores ho sakte hain: uska slope nahi hai.

> **Note:** Apna mark baseline se bahar rehna chahiye. Jo baseline khud slogan par nirbhar ho wo tay nahi rehti, aur poore mean ke saath dhakka (n - 1) / n ke factor se chhota ho jaata hai.

## Hal tak pahuncho

### Example 1: teen slogans wala stall

Marks 4, 1, 1. Sum 6 hai. Pehle slogan ke baaki ka mean (6 - 4) / 2 = 1 hai, isliye uska advantage 3 hai. Baaki dono ka 1 - (6 - 1) / 2 = -1.5. Do slogans wala ek doosra stall ho to G 2 hai, isliye pehle slogan ke log chances ke aage weight -3 / (2 * 3) = -0.5 hai.

**Kyun ye example?** Isme dono divisions dikhte hain, stall ke size se aur stalls ki ginti se.

### Brute force

Har slogan ke liye saare slogans phir se dekho. 5,000 slogans par pehle softmax se pehle hi 25 million baar dekhna padta hai.

### Optimal

`np.unique` `return_inverse` ke saath stall ke naam chhote numbers bana deta hai, aur `np.bincount` sum aur ginti deta hai. Unhe stall se chuno to saare advantages ek line mein mil jaate hain. Phir har slogan ka ek weight, mask ke saath, chances minus one-hot ko guna karta hai. `exp` se pehle sabse bada score ghata do.

## Code likho

Input padho, `slogan_lesson` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(N log N + N * T * V) hai aur extra space O(N * T * V) hai.

Aam galti: Saare slogans ka ek saath average lena. Tab sabse zyada slogans wala stall tay karta hai ki model kya seekhe.

**Apne aap ko sum se hatao, aur tumhare saathi bata denge ki tumhare marks ki keemat kya hai.**
