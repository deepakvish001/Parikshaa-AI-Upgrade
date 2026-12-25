## Samasya

**Har sawaal ke liye pehle register hue, poochhe gaye courts ke claims ka interest jodo.**

```text
Input      Output
6          25
1 3 2 5    55
2 8 1 3    51
1 10 1 2
1 6 3 1
2 12 1 3
2 12 2 3
```

Sawaal 1 ke waqt register me sirf court 2 wala claim hai, to total 25. Baad ke claims isse nahi badalte.

## Samasya samjho

- Claim tabhi ginta hai jab wo sawaal se pehle register hua ho.
- Saath me `d ≤ D` aur court `L..R` ke andar hona chahiye.
- Totals 32 bit se bade hote hain.

> **Note:** Claims kisi bhi day kram me aate hain, isliye day ke hisaab se seedha running sum nahi rakh sakte.

## Hal tak pahuncho

### Example 1: do claims aur do sawaal

Day 4, court 1, rate 10 register karo. Day 1, court 2, rate 3 register karo. Courts 1 se 2 ke liye day 6 poochho: rate sum 13 aur rate guna day ka sum 43, to 6 × 13 − 43 = 35. Day 2 poochho: sirf doosra claim match karta hai, 2 × 3 − 3 = 3.

**Kyun ye example?** Sirf do sum se ek hi formula har day D ke liye chalta hai.

### Brute force

Har sawaal ke liye saare pehle wale claims dekho. 36000 entries me ye lagbhag 300 million checks hain.

### Optimal

w × (D − d) barabar D·w − w·d hai. To total, w ke sum ka D guna minus w·d ka sum hai, aur stored sums me D aata hi nahi. Claim par teen limits hain: entry kram, day aur court. Entry list ko halves me todo. Left half ke claims right half ke sawaalon ke kaam aate hain. Dono halves day se sorted rakho, day D tak ke claims courts wale do Fenwick trees me daalo, phir range poochho. Halves ka size 1, 2, 4 aise badhao, aur har step ke baad trees khaali karo.

## Code likho

Input padho, `interestDue` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:court-interest-on-late-claims-run]]

Time complexity O(q log q log C) hai aur extra space O(q + C) hai.

Aam galti: trees saaf karna bhool jaana, ya w aur d ko 32 bit me multiply karna.

**Jab value sawaal par depend kare, to formula aise kholo ki stored sums depend na karein.**
