## Samasya

**Bank list banane wale card ke sabse kam badlaav batao, ya kaho ki namumkin hai.**

```text
Input   Output
abc     2
xy
abxyc
```

Cards ne abc aur xy pay kiya, aur bank abxyc dikhata hai. Pehla card ab, doosra xy, aur phir pehla c deta hai. Card do baar badalta hai.

## Samasya samjho

- Ek card ke andar kram kabhi nahi badalta.
- Switch `c` ke do padosiyon ke beech gina jaata hai, to pehli payment free hai.
- Koi mix `c` na de to jawab `-1` hai.

> **Note:** Jab dono cards ke paas zaroori letter ho, tab abhi pata nahi chalta ki kaunsa choice behtar hai.

## Hal tak pahuncho

### Example 1: greed galat ho jaata hai

Card ek me `gf` hai, card do me `gbg`, aur bank `ggbgf` dikhata hai. g ke liye card ek se shuru karo, to card do se g, b, g aur card ek se f aata hai: do switches. Card do se shuru karo to uska agla letter b hai, isliye g ke liye card ek par jaana aur wapas aana padta hai. Ye teen switches hain.

**Kyun ye example?** Dono cards pehla letter dete hain, isliye pakki aadat galat chun sakti hai.

### Brute force

`c` ki kaunsi jagahen pehle card ki hain ye chuno aur har choice check karo. Choices bahut tezi se badhti hain.

### Optimal

`a` ke `i` aur `b` ke `j` letters ke baad `c` ki agli jagah `i + j` hai. Do values rakho: aakhri letter `a` se ho to sabse kam switches, aur `b` se ho to. `a` se lene par `a` ke baad 0 aur `b` ke baad 1 jodo. `b` ke liye bhi aisa hi. Jawab dono aakhri values me chhoti hai. Har table ki ek row kaafi hai.

## Code likho

Input padho, `fewestSwitches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-cards-one-statement-fewest-run]]

Time complexity O(n · m) hai aur extra space O(m) hai.

Aam galti: har cell me ek hi value rakhna aur bhool jaana ki wo kis card par khatam hoti hai.

**Agar step ka daam pichhle choice par tika ho, to choice ko state me rakho.**
