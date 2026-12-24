## Samasya

**Digit string ko lo se hi tak ke numbers me, bina leading zero, kaatne ke tareeke gino.**

```text
Input   Output
2535    2
3 60
```

2535 me range 3 se 60 ke saath 25 aur 35 chalte hain, aur 25, 3, 5 bhi.

## Samasya samjho

- hi zyada se zyada 999 hai, isliye naap me 3 se zyada digits nahi.
- 0 se shuru hone wala tukda naap nahi hai.
- Count 0 bhi ho sakta hai aur bahut bada bhi.

> **Note:** State: prefix ki lambai. Transition: aakhri tukda 1, 2 ya 3 digits ka. Base case: khaali prefix ka ek tareeka.

## Hal tak pahuncho

### Example 1: zero wali ek chhoti line

Line 3105 lo, range 1 se 20. Pehla digit 3, 1 tareeka. 31 ke liye sirf 3 aur 1. 310 ke liye sirf 3 aur 10, kyunki akela 0 allowed nahi. 3105 ke liye sirf 3, 10, 5, to jawab 1.

**Kyun ye example?** Zero apne pehle wale digit ko saath jodne par majboor karta hai, aur laparwah code yahin galti karta hai.

### Brute force

Har pehla tukda try karo aur baaki ko har baar dobara solve karo. 100000 digits ki line ke cuts ginti se bahar hain.

### Optimal

ways[i] ko pehle i digits kaatne ke tareeke maano. Aakhri tukda us prefix ke aakhri 1, 2 ya 3 digits hain. Agar tukda 0 se shuru nahi hota aur lo se hi me hai, to usse pehle wale chhote prefix ke tareeke jodo. ways[0] ko 1 rakho. Sirf pichhli teen entries padhi jaati hain, to array ki jagah teen variables chal jaate hain.

## Code likho

Input padho, `splitWays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tailor-measure-digits-split-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: leading zero allow karna, ya modulus bhool jaana jab tak number overflow ho jaaye.

**String ko baantne me poocho ki aakhri tukda kya ho sakta hai.**
