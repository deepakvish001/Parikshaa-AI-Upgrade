## Samasya

**Cards ke grid ko four-way tree me badlo aur har level ki ek line print karo.**

```text
Input   Output
4       *
1100    100*
1100    1001
0010
0001
```

Poora stand mixed hai. Teen quarters me ek ek rang hai. Aakhri quarter mixed hai aur chaar seats me khulta hai.

## Samasya samjho

- Node ek square block hai, aur uske children uske chaar quarters.
- Ek rang wala block kabhi nahi katta.
- Children ka kram top-left, top-right, bottom-left, bottom-right hai.

> **Note:** Level ke andar ka kram parents ke hisaab se hai, to seedhi queue se ye apne aap milta hai.

## Hal tak pahuncho

### Example 1: ek stand jiska ek hissa alag hai

Rows `00`, `10` lo, 2 by 2 stand. Ye mixed hai, to pehli line `*` hai. Chaar seats hain 0 (top-left), 0 (top-right), 1 (bottom-left), 0 (bottom-right), to doosri line `0010` hai.

**Kyun ye example?** Akela 1 dikhata hai ki kram me bottom-left kahan aata hai.

### Brute force

Blocks ki queue rakho aur har block ke saare cells padh kar jaancho. Har level zyada se zyada poora grid padhta hai, to kharch O(n^2 log n) hai. Yahan ye chal jaata hai, par wahi cells baar baar dekhe jaate hain.

### Optimal

Block ek rang ka tabhi hai jab uske chaaron quarters usi rang ke leaf hon. To pehle cells se side 2 wale blocks ka jawab nikaalo, phir unse side 4 ka, aur aise hi aage. Isme lagbhag `n^2` ka chaar tihaai entries chhui jaati hain. Phir root se shuru karo; har node ki value likho, aur har `*` ke chaar quarters agle level me jodo.

## Code likho

Input padho, `fourWay` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-card-stunt-four-way-tr-run]]

Time complexity O(n^2) hai aur extra space O(n^2) hai.

Aam galti: sirf kone ke cards dekh kar faisla karna, ya children ko column ke hisaab se likhna.

**Pehle chhote squares ka jawab nikaalo, phir bade square ko sirf chaar jagah dekhna hai.**
