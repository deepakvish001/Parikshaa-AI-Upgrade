## Samasya

**Island 1 se island n tak kam se kam boat boardings batao.**

```text
Input     Output
6 4       4
2 5 6
3 1 2 3
3 5 3 4
2 4 5
```

Doosri line 1 se 3 le jaati hai. Teesri line 3 se sirf aage, 4 tak. Chauthi line 4 se 5, aur pehli line 5 se 6.

## Samasya samjho

- Naav apni list me sirf aage chalti hai.
- Ek boarding me kai islands paar ho sakte hain.
- Usi line me doosre island par dobara chadh sakte ho.

> **Note:** Use ho chuki line me phir bhi naye islands ho sakte hain: pehli boarding wali jagah se pehle wale.

## Hal tak pahuncho

### Example 1: ek line do baar mili

Line 7, 8, 9, 10 lo. Pehle island 9 par pahunch kar chadhte ho: island 10 naya hai. Baad me island 7 par pahunch kar usi line me chadhte ho: ab 8 naya hai, aur 9 se aage dobara dekhna nahi.

**Kyun ye example?** Poori line ko used maan lene se island 8 kho jaata.

### Brute force

Har round me har reached island se har line par chadho aur baad wale saare islands jodo. 60000 islands ki ek lambi line par ye bahut slow hai.

### Optimal

Islands ko queue se search karo, taaki kam boardings pehle aayen. Har line ki ek limit rakho: wahan se aage ki positions ho chuki hain. Position p par chadhne se p + 1 se limit tak scan hota hai, phir limit p ho jaati hai. Har position zyada se zyada ek baar scan hoti hai.

## Code likho

Input padho, `fewestBoats` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-way-boat-lines-fewest-boar-run]]

Time complexity O(n + total length) hai aur extra space O(n + total length) hai.

Aam galti: line ko do-tarfa maanna, ya usme dobara kabhi na chadhna.

**Ye yaad rakho ki list kahan tak ho chuki hai, sirf ye nahi ki use chhua tha.**
