## Samasya

**Har ball par ek jaise chance wali bowler ke pehle wicket ki ball ka hisaab do, aur chahe gaye chance ke liye kitni balls lagengi.**

```text
Input     Output
1         5.000000
0.2 2 2   0.200000 0.800000
1 3       0.128000 0.512000
0.5 0.9   4 11
```

p = 0.2 par 1 se 4 balls ke baad wicket na milne ka chance 0.8, 0.64, 0.512, 0.4096 hai. Ye pehli baar ball 4 par 0.5 ya kam hota hai, isliye q = 0.5 ka jawab wahi hai.

## Samasya samjho

- `k` mein wicket wali ball bhi gini jaati hai, isliye ball 1 ka chance p hai.
- "k ke baad" ke liye bas pehli k balls khaali honi chahiye.
- 10^-12 ki chhoot sirf exact barabari ka faisla karti hai.

> **Note:** Ye geometric distribution hai. Agar 10 balls mein wicket nahi mila, to wahan se intezaar utna hi lamba hai jitna shuru mein tha.

## Hal tak pahuncho

### Example 1: aadha chance

p = 0.5 aur q = 0.9 lo. Wicket nahi: 1 se 4 balls ke baad 0.5, 0.25, 0.125, 0.0625. Hume 0.1 ya kam chahiye, isliye 4 balls. Logs se: log 0.1 / log 0.5 = 3.32, upar round karke 4.

**Kyun ye example?** Ball by ball chalna aur logs, dono ek hi jawab dete hain, aur dikhta hai ki upar round kyun karte hain.

### Brute force

Har ball par 1 - p se guna karte jao. p = 0.00001 aur q = 0.999 par ek hi sawaal ke 690,773 steps hain.

### Optimal

Dono chance 1 - p ki powers hain. Sabse kam balls ke liye poocho ki (1 - p)^n kab 1 - q aur chhoot se zyada nahi rehta. Logs ise ek division bana dete hain; ceiling pehli poori ball deti hai. p = 1 par jawab 1 hai.

## Code likho

Input padho, `wicket_waits` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m + r) hai aur extra space O(m + r) hai.

Aam galti: Bina chhoot ke upar round karna. p = 0.1 aur q = 0.271 par division 3.0000000000000004 deta hai, aur jawab 4 par kood jaata hai.

**Ye socho ki abhi tak kuch nahi hua iska chance kya hai: wo har baar ek hi factor se ghatta hai.**
