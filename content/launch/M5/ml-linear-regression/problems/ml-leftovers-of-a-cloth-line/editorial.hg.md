## Samasya

**Dekho ki di hui line kitni theek baithti hai: galtiyon ke squares ka sum, sabse kharab row, aur uski galti.**

```text
Input         Output
1             5.000000000 3 2.000000000
4 0.50 1.00
2 4 6 10
3 3 4 8
```

Heights 2, 4, 6, 10 ke andaze 2, 3, 4, 6 hain. Sirf row 0 aur 3 chooki, 1 aur 2 se, isliye sum 1 + 4 = 5 hai aur row 3 sabse kharab hai.

## Samasya samjho

- Leftover ko residual bhi kehte hain. Ye asli minus andaza hai, ulta nahi.
- Square se dono taraf ki galti ginti hai, aur dugni galti chaar guna ginti hai.
- Sabse kharab row bina sign ke chuni jaati hai par sign ke saath batayi jaati hai.

> **Note:** Bahut rows ka chhota sum bhi ek bahut kharab row chhupa sakta hai. Isliye sum ke saath sabse kharab row dikhana kaam ka hai.

## Hal tak pahuncho

### Example 1: teen shirts

Line 3x + 1, heights 1, 2, 3, kapda 6, 4, 10. Andaze 4, 7, 10 aur leftovers 2, -3, 0 hain. Sum 4 + 9 + 0 = 13 hai. Sabse kharab row 1 hai, -3 ke saath.

**Kyun ye example?** Sign ke saath sabse bada leftover 2 hai, par sabse door -3 hai.

### Brute force

Loop se rows par chalo, chalta hua sum aur ab tak ka sabse door leftover rakho. Ye sahi hai, dheema sirf Python loop ki wajah se hai.

### Optimal

Saare leftovers ek array mein nikalo. Square karke jodo to sum mil gaya. Sabse badi absolute value ki jagah sabse kharab row hai, aur barabari mein pehli jagah apne aap jeetti hai. Us jagah ki sign wali value padho.

## Code likho

Input padho, `leftovers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Sign hataye bina sabse bada leftover dhoondhna. Tab jis uniform ka andaza bahut zyada tha wo kabhi nahi milta.

**Array mein sign rakho aur unhe sirf compare karte waqt hatao.**
