## Samasya

**Tank 1 ke alawa har tank ko zero karne ke liye sabse kam bhare hue metres nikaalo.**

```text
Input         Output
5 10          23
0 7 8 -25 4
1 2 3
2 3 5
1 4 2
4 5 6
```

Sadak 2-3, 1-2, 4-5 aur 1-4 ke peechhe balances 8, 15, 4 aur -21 hain. cap 10 par 1, 2, 1 aur 3 chakkar lagte hain: 5 + 6 + 6 + 6 = 23 m.

## Samasya samjho

- Sadak ke peechhe ka poora balance usi sadak se guzarna hai.
- Aadha bhara chakkar bhi poore jitna mehenga hai.
- Tank 1 par bacha hua headworks sambhaal leta hai.

> **Note:** Paani tank me ruk sakta hai, to ek sadak ke chakkar kai gaon share kar sakte hain.

## Hal tak pahuncho

### Example 1: ek sadak share karne wali do zarooratein

cap 5 lo, tank 2 aur 3 dono 3 litre kam, saath me road 1-2 4 m aur 2-3 1 m. Road 2-3 par 1 chakkar, 1 m. Road 1-2 par 6 litre, to 2 chakkar, 8 m. Total 9 m.

**Kyun ye example?** Isme upar wali sadak par sharing aur upar ki taraf rounding dono dikhte hain.

### Brute force

Har sadak ke peechhe wale hisse par chal kar balances jodo. Ye lagbhag n square steps hai.

### Optimal

Tank 1 par root karo. Reverse breadth-first order me tank ki value uska balance plus children ki values hai. Upar wali sadak ko `ceil(abs(value) / cap)` chakkar chahiye. Chakkar guna lambai jodo, phir value upar bhejo. 64-bit total rakho.

## Code likho

Input padho, `tankerMetres` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tanker-trips-to-level-village-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: chakkar neeche round karna, ya jod ki jagah har tank ke absolute jodna.

**Neeche ke ulte balances upar wali sadak se pehle hi cancel ho jaate hain.**
