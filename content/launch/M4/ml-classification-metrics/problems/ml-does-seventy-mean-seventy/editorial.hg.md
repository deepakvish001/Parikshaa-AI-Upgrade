## Samasya

**Pattiyon ko unke diye chance se group karo aur naapo ki har group ka waada asliyat se kitna door hai.**

```text
Input                 Output
2                     0.185000 0.230000 2
4 5                   0.400000 0.700000 0
7000 1000 7600 1800
1 0 0 0
2 2
3000 9000
1 1
```

Hisse 3 ne 0.73 ka waada kiya aur 0.5 mila, hisse 0 ne 0.14 ka aur 0 mila. Gaps 0.23 aur 0.14 hain, unka mean 0.185 hai, aur dono ne zyada waada kiya.

## Samasya samjho

- `chance` poora number hai, isliye `7000` ka matlab 0.7 hai.
- Border wala chance upar jaata hai, aur `10000` aakhri hisse mein hi rehta hai.
- Khaali hisson ka na gap hai na wazan.

> **Note:** Model pattiyon ko bilkul sahi kram mein rakh kar bhi bade gaps de sakta hai. Ye naap numbers ko dekhta hai, kram ko nahi.

## Hal tak pahuncho

### Example 1: do hisson mein teen pattiyan

`bins = 2` lo aur chances 0.2, 0.6, 0.8, sick 0, 1, 0. Hisse 0 ka mean 0.2 aur share 0: gap 0.2, size 1. Hisse 1 ka mean 0.7 aur share 0.5: gap 0.2, size 2. Expected gap 0.2 hai, worst 0.2, aur do hisse zyada waada karte hain.

**Kyun ye example?** Isse dikhta hai ki share hisse ke andar gina jaata hai, ek ek patti par nahi.

### Brute force

Har hisse ke liye saari pattiyan dobara dekho. 100,000 pattiyan aur 1,000 hisson par ye 100 million jaanch hain.

### Optimal

Hissa number `chance * bins / 10000` ka poora bhaag hai, jo aakhri hisse par rok diya jaata hai. Phir weighted ginti se saare hisson ka size, kul waada aur kul beemar pattiyan ek saath milti hain. Dono totals ghatao aur size se divide karo. Farq ka sign bilkul exact batata hai ki kisne zyada waada kiya.

## Code likho

Input padho, `promise_gaps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + bins) hai aur extra space O(n + bins) hai.

Aam galti: Gaps ka seedha mean le lena. Tab ek ajeeb patti wala hissa hazaaron pattiyon wale hisse jitna shor karega.

**Waade aur nateeje ko group dar group milao, aur bade group ko zyada wazan do.**
