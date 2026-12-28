## Samasya

**Ek prompt aur ek answer ke liye guzre tokens aur attention scores gino, notes ke saath aur bina.**

```text
Input   Output
2       5 12 15 31
3 3     4 4 10 10
4 1
```

3 aur 3 ke liye notes prompt ko doosri aur teesri baar padhne se bachate hain: 12 ki jagah 5 tokens aur 31 ki jagah 15 scores.

## Samasya samjho

- Pehla naya token prefill se aata hai, isliye uske baad sirf `G - 1` decode steps hain.
- Notes ke saath token model se ek hi baar guzarta hai, par apne se pehle ke saare tokens ko phir bhi dekhta hai.
- Scores `j <= i` wale pairs hain, triangle hai, square nahi.

> **Note:** Prefill kai rows ek saath karta hai, decode step sirf ek. Isliye padhna har token par tez hai aur likhna dheema.

## Hal tak pahuncho

### Example 1: ek chhota sawaal

P = 2, G = 3. Sizes 2, 3, 4 hain. Notes ke saath 4 tokens 3 + 3 + 4 = 10 scores banate hain. Notes ke bina 9 tokens 3 + 6 + 10 = 19 banate hain.

**Kyun ye example?** Teen sizes itne kam hain ki triangles kaagaz par ban jaate hain.

### Brute force

Saare `G` steps chalao aur row by row gino. 10,000 requests mein se har ek mein das lakh naye tokens hon to ye khatam hi nahi hoga.

### Optimal

Aakhri size `P+G-1` hai. Notes ke saath rows milkar usi size ka ek triangle banati hain. Notes ke bina `P` se `P+G-1` size ke triangles jodo: pehle `n` triangles ka sum `n(n+1)(n+2)/6` hai, isliye `P` se pehle ka hissa ghata do. Poore numbers mein hi raho.

## Code likho

Input padho, `count_work` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: `/` se divide karna. Result float hota hai, jo sirf 53 bits rakhta hai, aur aakhri digits galat ho jaate hain.

**Notes kai triangles ko ek bana dete hain.**
