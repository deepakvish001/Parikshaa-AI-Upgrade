## Samasya

**Steel pipes ki har ginti k ke liye n - 1 pipes ka sabse sasta set batao jo saare plots ko jod de.**

```text
Input     Output
5 8       22 14 10 12 18
1 2 9 0
2 3 7 0
3 4 4 0
4 5 2 0
1 2 1 1
2 3 3 1
3 4 6 1
4 5 8 1
```

Plastic tree 22 ka hai. Chaar steel pipes cost ko -8, -4, +2 aur +6 se badalte hain, to jawab 22, 14, 10, 12 aur 18 hain.

## Samasya samjho

- Plan me theek `n - 1` pipes hain, to usme koi loop nahi.
- `k` steel pipes ki theek ginti hai, zyada se zyada nahi.
- `k` ki kuch values dono siron par namumkin ho sakti hain.

> **Note:** Zyada steel zabardasti lene se plan sasta bhi ho sakta hai aur mehenga bhi. Cost pehle ghatta hai aur phir badhta hai.

## Hal tak pahuncho

### Example 1: do steel pipes, ek mehenga plastic pipe

Plastic pipes 1-2 (1), 2-3 (9), 3-4 (1) aur steel pipes 1-3 (4), 2-4 (5) lo. Plastic tree 11 ka hai. Pipe 1-3, 2-3 ko bahar karta hai: badlav -5. Ab pipe 2-4, 1-2, 1-3 aur 3-4 ke saath loop banata hai. 9 ja chuka hai, to wo 1 wala pipe bahar karta hai: badlav +4. Jawab 11, 6, 10 aur -1 hain.

**Kyun ye example?** Sirf pehle tree se milaane par doosra pipe phir se 9 bachata hua lagta.

### Brute force

Saare sets aazmaana namumkin hai. Har steel pipe ke liye plastic wala hissa phir se banana karib 80 million steps leta hai.

### Optimal

Har steel pipe ko `x` se sasta karo. Steel pipe `e` sabse achhe tree me tab hai jab uske ends saste steel pipes aur `c_e - x` se neeche ke plastic pipes se nahi jude. `x` badhne par ye sach rehta hai, to steel pipes sirf andar aate hain. Har ek apne badlav par aata hai, aur `k` ka jawab plastic tree plus `k` sabse chhote badlav hai. Unhe paane ke liye steel pipes saste se mehenge tak daalo, jo steel loop banaye use chhodo, aur loop ke sabse mehenge plastic pipe ki jagah lo. Path par chalna O(n) hai. Na hone wale plastic pipe ko bahut bada daam milta hai, jisse namumkin values dikh jaati hain.

## Code likho

Input padho, `leastCosts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:orchard-pipes-exactly-k-steel-run]]

Time complexity O(m log m + n^2) hai aur extra space O(n + m) hai.

Aam galti: har steel pipe ko pehle plastic tree se naapna.

**Matroid exchange cost ko k me convex banata hai, to sorted akele swaps har k ka jawab dete hain.**
