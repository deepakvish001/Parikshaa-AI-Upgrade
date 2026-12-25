## Samasya

**Rectangle ka jo hissa tirche square ke andar hai, uske area ka dugna batao.**

```text
Input             Output
2                 4
0 0 2 0 0 2 2     8
0 0 3 -1 -1 1 1
```

Pehle case me (0, 0) ke aas paas r = 2 wala square stall me line x + y = 2 ke neeche wala triangle dhakta hai. Uska area 2 hai, to jawab 4 hai.

## Samasya samjho

- Mat 45 degree ghooma hua square hai.
- Use sirf center aur r batate hain.
- Sirf edge ya point par chhoona 0 deta hai.

> **Note:** Common shape ke saare kone integer points hain, isliye area ka dugna integer hai aur 64 bits me aata hai.

## Hal tak pahuncho

### Example 1: center ke ek taraf wala stall

(0, 0) ke aas paas r = 5 lo aur stall (1, 1) se (4, 3) tak. (4, 3) wala box 24 - 4 = 20 deta hai. (1, 3) aur (4, 1) wale box 6 aur 8 dete hain, aur (1, 1) wala 2. Jawab 20 - 6 - 8 + 2 = 8 hai.

**Kyun ye example?** Isme chaaron kone ki values dikhti hain aur sirf ek me triangle katta hai.

### Brute force

Har unit cell dekho, diagonals se kaato aur mat par aaye tukde gino. r ek billion ke paas ho to cells bahut zyada ho jaate hain.

### Optimal

Mat ka center (0, 0) par le aao. Origin aur kisi kone ke beech ka box ek hi quadrant me hota hai, jahan mat triangle x + y ≤ r jaisa hai. Isliye dono sides ko r par kaato, rectangle lo aur a + b - r legs wala triangle ghatao, agar ye positive ho. Value ko kone ke coordinates ke product ka sign do. Stall phir (x2, y2) wali value, minus (x1, y2) aur (x2, y1) wali, plus (x1, y1) wali hai.

## Code likho

Input padho, `sharedArea` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:diamond-charger-over-painted-s-run]]

Time complexity O(1) per case hai aur extra space O(1) hai.

Aam galti: 10^18 ke paas areas ke liye floating point lagana, ya side ko r par kaatna bhool jaana.

**Rectangle origin se chaar signed boxes hai, aur har box aasaan hai.**
