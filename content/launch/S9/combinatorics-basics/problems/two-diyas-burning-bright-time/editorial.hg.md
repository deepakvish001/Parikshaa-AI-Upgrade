## Samasya

**`k` diyon ke har chunaav ka roshan samay jodo.**

```text
Input   Output
3 2     5
0 4
2 6
3 5
```

`k = 2` me 3 chunaav hain. Unke saath jalne ke samay [2,4], [3,4] aur [3,5] hain, to 2 + 1 + 2 = 5.

## Samasya samjho

- `l[i]` aur `r[i]` diya `i` ke jalne ke samay ke do sire hain.
- Roshan hone ko do chune hue diye ek saath chahiye.
- Jod bahut bada hota hai, isliye sirf remainder print hota hai.

> **Note:** End moment ki apni koi lambai nahi, isliye sirf chhoone wale diye kuch nahi jodte.

## Hal tak pahuncho

### Example 1: teen diye, do chunne hain

Diye [0,3], [1,5], [2,4]. 1 se 2 tak do jalte hain: 1 roshan chunaav. 2 se 3 tak teen: saare 3 chunaav. 3 se 4 tak do: 1 chunaav. Jod 1 + 3 + 1 = 5.

**Kyun ye example?** Beech wale tukde me do se zyada diye jalte hain, jahan jode ginna aur chunaav ginna alag ho jaata hai.

### Brute force

Har chunaav ka roshan samay naapo. Chunaav itne ho sakte hain ki koi computer unhe gin nahi sakta.

### Optimal

Jod ko palto: har moment utne chunaav jodta hai jitne us waqt roshan hain. Padosi end points ke beech jalte diyon ki ginti `c` tay hai. Unme se kam se kam do wale chunaav: saare `C(n, k)`, minus `C(n-c, k)` jinme ek bhi nahi, minus `c·C(n-c, k-1)` jinme theek ek. Tukde ki lambai se guna karo. End points ek baar sort karke sweep karo aur `c` rakho.

## Code likho

Input padho, `totalBright` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-diyas-burning-bright-time-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: `C(c,2)·C(n-2,k-2)` ginna, jo ek chunaav ko kai baar ginta hai.

**Ye pucho ki har moment jod me kitna deta hai, ye nahi ki har chunaav me kitna hai.**
