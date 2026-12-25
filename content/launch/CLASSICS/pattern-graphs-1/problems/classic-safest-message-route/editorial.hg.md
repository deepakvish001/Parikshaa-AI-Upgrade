## Samasya

**Office `s` se chali chitthi ke office `t` tak pahunchne ka sabse bada chance batao.**

```text
Input     Output
4 4 1 4   0.720000000
1 2 90
2 4 80
1 3 50
3 4 90
```

1, 2, 4 se jaane par 0.9 aur 0.8 ka gunanfal 0.72 hai. 1, 3, 4 se 0.45 milta hai, to 0.72 print hota hai.

## Samasya samjho

- Route ka chance uske raaston ke chances ka gunanfal hai, jod nahi.
- Raasta dono taraf chalta hai, aur do raaste ek hi offices ko jod sakte hain.
- `s` aur `t` same hon to jawab 1 hai; kuch na jode to 0.

> **Note:** Lamba route chhote se behtar ho sakta hai, isliye raaston ki ginti kaam nahi aati.

## Hal tak pahuncho

### Example 1: ghoom kar jaana direct raaste se behtar

Office 1 se 3 tak 50 percent ka direct raasta lo, aur office 2 se hokar 80 percent ke do raaste. Ghoom kar 0.8 × 0.8 = 0.64 milta hai, jo 0.5 se bada hai.

**Kyun ye example?** Office 3 ke liye pehla mila chance 0.5 hai, aur wo final nahi hai.

### Brute force

Saare raaston par baar baar chalo aur dono siron ko behtar karo jab tak kuch na badle. Isme `m` raaston ke `n` passes lag sakte hain, karib 800 million steps.

### Optimal

Har raasta zyada se zyada 1 se multiply karta hai, to lamba hone par route ka chance kabhi nahi badhta. Har office ka ab tak ka best chance rakho aur use max-heap me daalo. Sabse bada nikalo. Koi doosra route use hara nahi sakta, kyunki baaki har route chhoti value se shuru hota hai aur sirf ghat sakta hai. Har padosi ko nikla chance guna raaste ka chance do, behtar ho to push karo. Purani entries chhod do. `t` nikalte hi ruk jao.

## Code likho

Input padho, `bestChance` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-safest-message-route-run]]

Time complexity O((n + m) log n) hai aur extra space O(n + m) hai.

Aam galti: office ko pehli baar pahunchte hi final maan lena, ya chances multiply karne ki jagah loss jodna.

**Jab har step value ko sirf ghataata hai, to sabse bada pehle pakka kar sakte ho.**
