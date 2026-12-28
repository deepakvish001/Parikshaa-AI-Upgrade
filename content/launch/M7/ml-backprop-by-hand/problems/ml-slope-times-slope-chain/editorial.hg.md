## Samasya

**Ek number wale steps ki chain ke liye aakhri mark aur har stage par uska slope nikaalo.**

```text
Input         Output
2             4.000000
2.00 3        12.000000 4.000000 4.000000 1.000000
times 3.00    5.000000
add -4.00     0.000000 1.000000 1.000000
square 0.00
-1.00 2
relu 0.00
add 5.00
```

Case 1 mein stages 2, 6, 2, 4 hain. Ant se slopes 1, phir 1 guna 4, phir 4 guna 1, phir 4 guna 3 yaani 12 hain.

## Samasya samjho

- Slopes steps se ek zyada hain, kyunki input bhi ek stage hai.
- Aakhri slope hamesha 1 hai: mark utna hi hilta hai jitna wo khud hila.
- Slope 0 ka matlab hai ki us stage ki chhoti harkat raaste mein kho jaati hai.

> **Note:** Local slope us number ka hota hai jo step mein gaya. `square` ke liye wo andar gaye number ka dugna hai, result ka dugna nahi.

## Hal tak pahuncho

### Example 1: teen steps ki chain

1 lo, `add` 2, `square`, `times` 10. Stages 1, 3, 9, 90 hain. Peeche chalte hue: 1, phir 10, phir 10 guna 6 = 60, phir 60 guna 1 = 60. 1 ko 1.01 karne par 90.601 aata hai, yaani lagbhag 60 guna 0.01 zyada.

**Kyun ye example?** Chhota sa dhakka bina calculus ke slope 60 ko sahi thehrata hai.

### Brute force

Har stage par ek harkat shuru karo aur use baad ke saare steps se bhejo. 1000 steps par ek hi chain mein ye lagbhag 500,000 steps dohrata hai.

### Optimal

Saari stages chain ka ek hi pichhla hissa baantti hain. Isliye ek baar aage jao aur har step mein gaya number rakho. Phir 1 se shuru karke aakhri step se pehle tak jao. Har step par aate hue slope ko local slope se guna karo aur jawab likh lo. Har step kul do baar dekha jaata hai.

## Code likho

Input padho, `chain_slopes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k) hai aur extra space O(k) hai.

Aam galti: Local slope us number se nikaalna jo step se bahar aaya. `add` aur `times` mein ye sahi lagta hai, `square` mein galat ho jaata hai.

**Step se pehle ka slope uske baad ke slope guna step ke apne slope ke barabar hai.**
