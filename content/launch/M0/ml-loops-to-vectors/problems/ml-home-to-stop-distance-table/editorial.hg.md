## Samasya

**Har ghar se har stop tak ki sadak wali doori ki table banao.**

```text
Input   Output
1       2 3
2 3     3.00 6.00 2.00
0 0     5.00 4.00 6.00
3 -1
1 2
3 3
-2 0
```

Ghar 0 (0, 0) par hai, isliye uski row bas har stop ke `x` ka size plus `y` ka size hai: 3, 6 aur 2.

## Samasya samjho

- Table ki ek row ek ghar ki hai, ek column ek stop ka.
- `x` ka gap aur `y` ka gap dono positive gine jaate hain.
- Table mein `n` rows aur `m` columns hain, tab bhi jab inmein se koi 1 ho.

> **Note:** Pairwise tables poori machine learning mein baar baar aati hain: kaunsi photo kis jaisi hai, kaunsa word kise dekhta hai.

## Hal tak pahuncho

### Example 1: ek hi sadak par do ghar aur do stops

Ghar x = 1 aur 6 par, stops x = 4 aur 9 par, sabka y ek hi. Gharon ko column mein likho. Row 1 hai 1 - 4 = -3 aur 1 - 9 = -8; row 2 hai 6 - 4 = 2 aur 6 - 9 = -3. Minus sign hata kar table 3, 8 aur 2, 3 hai.

**Kyun ye example?** Ek hi coordinate ho to phailna saaf dikhta hai: column sideways bharta hai, row neeche ki taraf.

### Brute force

Gharon aur stops par do loops. Ye sahi hai, par Python mein ek baar mein ek chhota sum karta hai, jo badi table par dheema hai.

### Optimal

NumPy shapes ko right se milata hai, aur size 1 phail jaata hai. Isliye `(n, 1, 2)` aur `(1, m, 2)` se `(n, m, 2)` banta hai: har pair ke dono gaps. Absolute value lo, phir last axis par jod do.

## Code likho

Input padho, `walk_table` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n * m) hai aur extra space O(n * m) hai.

Aam galti: Minus sign hatane se pehle gaps jod dena. Tab 3 ka gap aur -3 ka gap mil kar 6 ki jagah 0 km dete hain.

**Size 1 ka naya axis "har ek apne partner ke saath" ko "har ek sabke saath" bana deta hai.**
