## Samasya

**Wo `k` words dhoondo jinka hona khush nishaan se sabse zyada juda hai, unke score aur side ke saath.**

```text
Input         Output
1             0 6.000000 1
6 4 2         2 3.000000 -1
1 1 1 0 0 0
1110
1101
1100
0111
0110
0110
```

Word 0 chhe reviews ko poora alag karta hai aur 6 paata hai, jo 6 reviews mein sabse bada score hai; uske baad word 2 hai, score 3.

## Samasya samjho

- Word ka hona gina jaata hai, kitni baar aaya ye nahi.
- Naakhush reviews ki taraf jhuka word bhi utna hi bada score pa sakta hai jitna khush wala; sirf side alag hai.
- Jo word har review mein hai wo kuch nahi batata, isliye uska score 0 hai.

> **Note:** Score reviews ki ginti ke saath badhta hai. Words ko ek hi set ke andar compare karo, alag size ke do sets ke beech nahi.

## Hal tak pahuncho

### Example 1: word "late"

10 reviews mein 5 khush hain. "late" 1 khush aur 4 naakhush mein hai: a = 1, b = 4, c = 4, d = 1. Yahan ad - bc = -15, aur 10 · 225 / (5 · 5 · 5 · 5) = 3.6. Side -1 hai.

**Kyun ye example?** Yahan chaaron boxes kaam aate hain: bina word wale reviews bhi utna hi batate hain jitna word wale.

### Brute force

Har word ke liye saare reviews par chalo, chaar boxes bharo aur chaar fractions jodo. Ye sahi hai, par Python mein 500,000 cells mein se har ek par ek dheema step lagta hai.

### Optimal

Asli aur expected ginti ka farq har box mein |ad - bc| / n hai. Chaaron fractions jodne par `n (ad - bc)^2` bata totals ka product milta hai. `happy` aur presence table ka product sab words ka `a` deta hai, aur totals se baaki. ad - bc ka sign hi side hai. Negative scores ka stable sort chhote numbers ko pehle rakhta hai.

## Code likho

Input padho, `telling_words` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · V + V log V) hai aur extra space O(n · V) hai.

Aam galti: Side ke liye `a` ko `b` se compare karna. 90 khush aur 10 naakhush reviews hon to lagbhag har word zyada khush reviews mein hota hai; hisse compare karne hain.

**Do totals aur ek box poori table tay kar dete hain, isliye ek matrix product poori vocabulary ka score de deta hai.**
