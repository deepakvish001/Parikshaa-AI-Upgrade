## Samasya

**Saari ghadiyon me un marks ki ginti jodo jin par sui sirf ek baar aati hai.**

```text
Input    Output
3        4
6 10 1   6
         0
```

m = 6 me sirf ghadiyan 1 aur 5 seedha mark 1 par lautti hain. Baaki chaar ghadiyan mark 1 chhod kar kabhi wapas nahi aati, har ek ka ek ek-baar wala mark.

## Samasya samjho

- Ghadi `a` `a^0, a^1, a^2, ...` modulo `m` dikhati hai.
- Aisi sequence hamesha ek loop me khatam hoti hai.
- Jawab 0 se m - 1 tak saare `a` par ek number ka jod hai.

> **Note:** m 10^12 tak hai, to ghadiyan ek ek karke nahi dekh sakte. Ghadiyon ko groups me gino.

## Hal tak pahuncho

### Example 1: m = 12, yaani 4 guna 3

2^2 ke liye, a odd ho to lead-in 0, 4 ka multiple ho to 1, aur 4 ke multiple se 2 zyada ho to 2. 3 ke liye lead-in sirf 3 ke multiples par 1 hai. Ghadi ka lead-in dono me se bada hai.

**Kyun ye example?** Repeat hone wala prime 1 se lambe lead-ins deta hai, jo jaldi ka andaza bhool jaata hai.

### Brute force

Har ghadi ko mark repeat hone tak chalao. Ye karib m² steps hain.

### Optimal

`m` ke ek prime power `p^e` ko dekho. Agar `p`, `a` ko divide nahi karta to powers shuru se loop me hain. Agar `a` me `p` theek `v` baar hai, to `t · v ≥ e` hote hi `a^t` 0 ho jaata hai, to lead-in `ceil(e / v)` hai. Lead-in zyada se zyada `t` tab hai jab `p`, `a` me bilkul na ho, ya kam se kam `ceil(e / t)` baar ho. Isse `phi(p^e) + p^(e - ceil(e/t))` residues milte hain. Chinese remainder theorem se primes par multiply karo. Jod `t = 0, 1, 2, ...` par `m` minus is ginti ka jod hai. Zyada se zyada 40 rounds me khatam hota hai.

## Code likho

Input padho, `leadTotal` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:clock-hand-steps-before-loop-run]]

Time complexity O(q · (√m + P · 40)), P is the number of different primes hai aur extra space O(P) hai.

Aam galti: `e / t` ko neeche round karna.

**Bahut saari cheezon par number jodna ho to har t ke liye gino ki kitni cheezen t se aage hain.**
