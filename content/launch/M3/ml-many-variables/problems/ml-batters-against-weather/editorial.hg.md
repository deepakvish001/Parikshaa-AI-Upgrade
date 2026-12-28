## Samasya

**Har batter ka har mausam reading ke saath Pearson correlation ek table mein bharo, aur jo column kabhi nahi badalta uske liye 0.**

```text
Input       Output
1           0.600000
4 2 1       0.000000
1.00 5.00
2.00 5.00
3.00 5.00
4.00 5.00
2.00
1.00
4.00
3.00
```

Pehle batter ki dooriyan -1.5, -0.5, 0.5, 1.5 hain aur mausam ki -0.5, -1.5, 1.5, 0.5. Products ka sum 3 hai, dono squared lengths 5 hain, isliye r 0.6 hai.

## Samasya samjho

- Column ko khiskane ya positive number se kheenchne par r nahi badalta.
- Jawab ki rows batters hain aur columns mausam readings.
- Sirf do matches hon to r hamesha 1, -1 ya 0 hota hai.

> **Note:** 0 ke paas ki value kehti hai "seedhi line nahi hai". Points phir bhi kisi curve par ho sakte hain, aur bada r bhi ye nahi batata ki wajah kaun hai.

## Hal tak pahuncho

### Example 1: teen shaamein

Runs 10, 20, 30 aur hawa 6, 6, 3. Dooriyan -10, 0, 10 aur 1, 1, -2 hain. Products ka sum -30 hai. Squared lengths 200 aur 6 hain, isliye r = -30 / sqrt(1200), lagbhag -0.87.

**Kyun ye example?** Isme rishta mazboot hai par line perfect nahi hai.

### Brute force

Columns ka har pair alag lo aur uske means aur lengths dobara nikalo. 60 by 60 columns par har column 60 baar taiyaar hota hai.

### Optimal

Mean aur length ek hi column ke hote hain, isliye har column ek baar taiyaar karo: centre karo aur length se divide karo. Phir products ke saare sums ek matrix product hain. Jin columns ki sabse badi aur sabse chhoti value barabar hai, unhe pehle 0 kar do.

## Code likho

Input padho, `match_strength` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n p q) hai aur extra space O(n (p + q)) hai.

Aam galti: Ye dekhna ki length exactly 0 hai ya nahi. Computer mein teen baar 0.1 ka mean exactly 0.1 nahi hota, isliye do constant columns ka r 1 lag sakta hai.

**Har column ek baar taiyaar karo, phir ek product har pair ka jawab deta hai.**
