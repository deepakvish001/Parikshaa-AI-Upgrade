## Samasya

**Weights ko saare steps se guzaaro jab har weight rate ko apne squares ke sum ke root se divide karta hai.**

```text
Input          Output
1              0.12397217 1.00000000 0.95833333
2 3 0.5 0.1    0.09803922 5.00000000 0.83333333
1.0 1.0 1.0
3.0 0.0 0.3
4.0 0.0 -0.4
```

Weight 1 ka sum 9, phir 25 hai. Uske steps 3 guna 0.5/3.1 aur 4 guna 0.5/5.1 hain, kul 0.876, isliye wo 1 se 0.124 par jaata hai.

## Samasya samjho

- `grads` ka ek column ek weight ka hai, ek row ek step ki.
- Abhi ke gradient ka square step lene se pehle hi sum mein hota hai.
- Doosra jawab rate khud hai, gradient ke bina.

> **Note:** Sum sirf badhta hai, isliye rate sirf gir sakta hai. Text data ke kabhi kabhi aane wale features ke liye ye achha hai, lambi training ke liye bura, jahan steps khatam ho sakte hain.

## Hal tak pahuncho

### Example 1: do knob, ek loud

`lr` 1, `eps` 1. Gradients (4, 0) aur phir (3, 2). Step 1 ke baad sums 16 aur 0, rates 1/5 aur 1. Step 2 ke baad sums 25 aur 4, rates 1/6 aur 1/3. Weights 0.8 + 0.5 = 1.3 aur 0.667 chale.

**Kyun ye example?** Doosra knob ek step soya raha aur uska rate ab bhi pehle se do guna hai.

### Brute force

Har step par saare purane squares dobara jodo. Ek column mein 20,000 steps hon to 200 million jod hote hain.

### Optimal

Naya sum purana sum plus ek square hai. Isliye `d` sums hi kaafi yaad hain: squares ki row jodo, sums ko rates mein badlo, weights chalao. Har line poori row par ek saath kaam karti hai.

## Code likho

Input padho, `tired_knobs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(T * d) hai aur extra space O(d) hai.

Aam galti: Poori row ka ek hi sum lena, jisse sabka ek hi rate banta hai. Tab ek loud weight baaki sabko dheema kar deta hai aur asli idea kho jaata hai.

**Yaad rakho ki har weight ko kitna dhakka mila, aur wahi tay kare ki wo ab kitna ghoomega.**
