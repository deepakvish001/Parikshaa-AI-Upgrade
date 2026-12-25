## Samasya

**Saare alag balanced notes batao jinme sabse kam brackets hataye gaye hon.**

```text
Input    Output
()a)()   2
         ()a()
         (a)()
```

`()a)()` me ek `)` zyada hai. Do me se kisi ek jagah se hatane par balanced note banta hai, aur aakhri `)` hatane se nahi.

## Samasya samjho

- Letters kabhi delete nahi hote.
- Hataye gaye brackets ki ginti sabse kam honi chahiye.
- Do tarike se bana same text ek hi baar print hota hai.

> **Note:** Sabse kam deletions ki ginti search se pehle ek pass me mil jaati hai.

## Hal tak pahuncho

### Example 1: aage ek closing bracket

`)q(` lo jisme ek letter hai. Pehle `)` ka koi partner nahi aur aakhri `(` ka bhi nahi, to dono me se ek ek hatakar `q` milta hai.

**Kyun ye example?** Yahan `(` aur `)` ki ginti barabar hai, phir bhi do brackets hatane padte hain. Sirf totals compare karna kaafi nahi.

### Brute force

Pehle 0 deletion ke saare sets, phir 1, aise hi aage, aur har ek check karo. 30 brackets me 30 deletions zaroori hon to ye lagbhag billion sets check karta hai.

### Optimal

Note par ek baar chalo aur bina jodi wale `(` ki ginti rakho. Bina partner wala `)` hatane wali `)` ki ginti badhata hai. Ant me jo open bacha wo bhi hatega. Ab backtrack karo: har bracket rakho ya hatao, par sirf in ginti tak, aur kuch open na ho to `)` mat rakho. Jab bacha hua hissa deletions na de sake ya open brackets band na kar sake to branch kaat do. Ek jaise brackets ki run ek choice hai, kitne hatane hain, isliye same note baar baar nahi banta. Bache repeats set hata deta hai.

## Code likho

Input padho, `balancedNotes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-trim-fewest-score-brac-run]]

Time complexity O(answers · n) in usual cases, at most O(2^b · n) hai aur extra space O(answers · n) hai.

Aam galti: sirf `(` aur `)` ke totals compare karna. Apne `(` se pehle aaya `)` phir bhi hatana padta hai.

**Pehle gino kitna hatana hai, phir sirf usi exact ginti ke liye search karo.**
