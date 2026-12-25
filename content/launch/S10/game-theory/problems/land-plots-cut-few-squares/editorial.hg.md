## Samasya

**Saare plots me jeetne wali pehli moves gino aur pehli wali batao.**

```text
Input   Output
3 2     1 1 2
7 2
3 3
5 3
```

Plot values 2, 1 aur 1 hain, to XOR 2 hai. Sirf plot 1 value 0 tak pahunch sakta hai.

## Samasya samjho

- Sirf chhoti side wale chauras tukde kat-te hain.
- Ek turn me zyada se zyada k tukde.
- 0 side wala plot khatam hai.

> **Note:** Values kabhi k se badi nahi hoti.

## Hal tak pahuncho

### Example 1: ek patti

k = 2 aur 5 guna 1 ki patti lo. Quotient 5 value 0 wale khatam plot par hai, aur 5 mod 3 = 2, to value 2. 2 tukde kaatne se 3 guna 1 bachta hai jiski value 0 hai, yaani jeet.

**Kyun ye example?** Patti sabse seedha case hai: wo saadha take-away game hai.

### Brute force

Har rectangle ki value moves par mex se nikaalo. Isko a guna b time aur memory chahiye, 10^18 par namumkin.

### Optimal

a = q·s + r likho. q ghat-te waqt chhoti side wahi rehti hai, aur q = 0 par plot value h wala chhota plot ban jaata hai. To q ke saath values h se shuru hoti hain aur har ek pichhli k ka mex hai. Chhoti table dikhati hai ki period k + 1 hai: h, phir 0 se k tak bina h ke. Ise Euclid ke end se plot tak jodo. Jeetne wali move ke liye chahiye value total XOR value hai. q se pehle wali k jagahon me baaki saari values hain, to zyada se zyada ek c chalta hai: chahiye value period me kahan hai dhoondo, c = (q - jagah) mod (k + 1) lo, aur dekho c, q se bada na ho.

## Code likho

Input padho, `winningCuts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:land-plots-cut-few-squares-run]]

Time complexity O(n log A) hai aur extra space O(n + log A) hai.

Aam galti: ye bhoolna ki period me h chhoda jaata hai.

**Game ki ek line par chhoti values likho, period dikh jaata hai.**
