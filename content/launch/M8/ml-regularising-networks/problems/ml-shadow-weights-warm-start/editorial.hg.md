## Samasya

**Run ke peeche ek dheeme average se chalo jiska decay dheere dheere badhta hai, aur zero wale start ka hissa hata kar bhi average do.**

```text
Input          Output
1              8.25000000 1.50000000
2 2 1 0.9000   8.64285714 1.57142857
11.00 22.00
8.00 -4.00
```

Do steps 2/11 aur 1/4 rakhte hain. Pehla weight 8.25 par pahunchta hai, aur shadow mein rows ka hissa 21/22 hai, isliye corrected value 8.642857 hai.

## Samasya samjho

- Steps 1 se gine jaate hain.
- Decay step ke saath badhta hai, jab tak `decay` ki had na aa jaaye.
- Hisson ka ek hi set saare `k` weights ke kaam aata hai.

> **Note:** Warm-up na ho to 0.999 ka decay shadow ko sainkdon steps tak 0 ke paas rakhega.

## Hal tak pahuncho

### Example 1: haath se teen steps

Maano rakhe hue hisse 0.5, 0.5, 0.8 hain aur rows 4, 8, 10. Rows 0.5, 0.5, 0.2 ke saath aati hain. Baad ke steps unhe 0.2, 0.4, 0.2 kar dete hain. Shadow 0.8 + 3.2 + 2 = 6 hai. Hisson ka jod 0.8 hai, isliye corrected value 7.5 hai.

**Kyun ye example?** Isse dikhta hai ki row sirf apne baad ke steps se feeki padti hai.

### Brute force

Shadow ko step by step badlo. Formula sahi hai, par 3 million chhote NumPy updates mein kai second lagte hain.

### Optimal

Niyam ko khol do. Row t ka hissa 1 minus uska d, guna baad ke saare d ka product hai. d ka cumulative product ant se lo, ek jagah khiska kar, aur aakhri step ke liye 1. Hisse guna rows hi shadow hai. Hisson ka jod 1 minus saare d ka product hai.

## Code likho

Input padho, `shadow_of_run` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(T · k) hai aur extra space O(T) hai.

Aam galti: 1 minus `decay` ki power T se divide karna. Ye tabhi sahi hai jab d kabhi na badle.

**Pehle har step ka hissa nikalo, phir average bas ek product hai.**
