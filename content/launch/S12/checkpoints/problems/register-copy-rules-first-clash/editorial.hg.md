## Samasya

**Wo pehla niyam batao jo pehle walon se takraata hai, aur theek usse pehle kitne counts free the.**

```text
Input     Output
6 3       3 1
1 4 3 5
1 2 2 1
4 5 1 2
```

Pehle do niyam chhe ke chhe pages ko baandh dete hain, to bas 1 count free hai. Teesra niyam page 4 aur 5 ke beech alag antar maangta hai.

## Samasya samjho

- Ek niyam "page y = page x + d" jaise `len` facts hai.
- Dono hisse overlap kar sakte hain.
- `f` takraane wale niyam se theek pehle pages ke groups ki ginti hai.

> **Note:** Takraane wala niyam clash dikhne se pehle kuch pages jod sakta hai, to har niyam se pehle `f` yaad rakho.

## Hal tak pahuncho

### Example 1: pages ki ek seedhi

4 pages par niyam `1 2 3 4` page 1 se 0, 4, 8, 12 upar deta hai, to f = 1. Phir `1 3 2 8` mel khaata hai. Phir `1 4 1 10` wahan 10 chahta hai jahan 12 tay hai, to t = 3.

**Kyun ye example?** Dono hisse overlap karte hain, isliye ek hi niyam se chain ban jaati hai.

### Brute force

Har fact ka ek edge banao aur har niyam ke baad saare groups check karo. Edges 900 million tak ho sakte hain.

### Optimal

Har block lambai 2^k ke liye antar wala union-find rakho, jahan element kisi page se shuru hone wala block hai. len lambai ka niyam sabse badi fit hone wali 2^k ke do blocks se dhak jaata hai. Blocks jodne ke liye: agar wo ek group me hain, to pata antar d ke barabar hona chahiye, warna clash. Nahi to unhe jodo aur phir unke baayein aadhe aur daayein aadhe usi d se jodo. Isse ek level ka har group ek level neeche bhi sach rehta hai, aur har level par jod zyada se zyada n - 1 baar hota hai.

## Code likho

Input padho, `firstClash` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:register-copy-rules-first-clas-run]]

Time complexity O(n log² n + q log n) hai aur extra space O(n log n) hai.

Aam galti: pehle se ek group wale pair par antar milaaye bina ruk jaana.

**Power-of-two blocks jodo, aur neeche tabhi utro jab jod naya ho.**
