## Samasya

**Wo joints gino jahan ek side doosri se kam se kam 2 joints aage tak jaati hai.**

```text
Input                Output
8                    2
1 2 3 4 -1 -1 -1 5
```

Joint 4 ke neeche ek pipe hai, to uski reach 1 aur 0 hai, jo theek hai. Joint 2 ki 2 aur 0 hai, aur main joint ki 3 aur 1. Ye do lopsided hain.

## Samasya samjho

- Har number ek joint hai, aur tags se jawab nahi badalta.
- Na hone wali side ki reach `0` hai.
- Theek 1 ka farak abhi bhi sahi hai.

> **Note:** Har joint alag se jaancha jaata hai, lopsided joint ke neeche wale bhi.

## Hal tak pahuncho

### Example 1: ek chhota fork aur ek chhoti line

`6 1 2 -1 -1 3 -1 4` lo. Joint 4 sabse neeche hai aur 1 batata hai. Joint 3 ke paas 1 aur 0 hain, to 2 batata hai. Joint 2 ke paas 2 aur 0 hain, to wo lopsided hai aur 3 batata hai. Joint 1, 1 batata hai. Main joint ke paas 1 aur 3 hain, to wo bhi lopsided. Ginti 2.

**Kyun ye example?** Isme do alag gehraiyon par lopsided joints hain.

### Brute force

Har joint ke liye dono sides me level by level neeche jaakar naapo. Joints ki lambi line par wahi pipe baar-baar naape jaate hain, jo O(n^2) hai.

### Optimal

Har joint ko sirf apne neeche ki do reach chahiye, to neeche se upar kaam karo. Call us hisse ki reach lautati hai jahan se wo shuru hui: khali jagah ke liye 0, warna badi side plus 1. Dono jawab milne ke baad aur lautane se pehle unhe milao, aur farak 1 se zyada ho to counter badhao. Har joint par ek visit, to O(n).

## Code likho

Input padho, `lopsidedJoints` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:count-lopsided-water-pipe-join-run]]

Time complexity O(n) hai aur extra space O(h), h is the height hai.

Aam galti: sirf main joint ko jaanchna, ya 1 ke farak ko lopsided maan lena.

**Ek bottom-up walk ek number lauta sakti hai aur saath me doosra gin sakti hai.**
