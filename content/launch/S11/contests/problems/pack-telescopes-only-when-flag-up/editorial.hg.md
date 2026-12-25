## Samasya

**Telescopes ka aisa order do ki pack hote waqt har ek ka flag upar ho.**

```text
Input     Output
4         1 2 3 4
1 0 1 0
1 2
2 3
3 1
3 4
```

1, 2, 3 aur 4 ko baari-baari pack karne par har baar flag upar wala telescope hi uthta hai.

## Samasya samjho

- Flag har pehle pack hue neighbour par ek baar palat-ta hai.
- `n` cables hain aur sab juda hai, to theek ek loop hai.
- Koi bhi sahi order chalega.

> **Note:** Agli chaal nahi, cables ke baare me socho.

## Hal tak pahuncho

### Example 1: ek triangle

Triangle me teeno flags upar hon to har ek ko pehle wale neighbours even chahiye: do telescopes 0 aur 2 lete hain, teesre ko bhi 0 ya 2 chahiye, jo ho nahi sakta.

**Kyun ye example?** Upar flags ki ginti even honi chahiye.

### Brute force

Pack hue telescopes ke saare sets search karo. Ye `2^n` sets hain, `n = 60000` par bekaar.

### Optimal

Order har cable ko direction deta hai, pehle sire se baad wale ki taraf. Telescope `v` apni baari par upar tab hai jab andar aati cables ki parity tay ho. Leaf ki ek cable hai, to parity direction tay kar deti hai; use hatao aur neighbour update karo. Sirf loop bache to ek cable ki direction guess karo; har agli apne aap tay hoti hai. Guess band na ho to parity galat hai. Doosra guess loop ki har cable ulta deta hai, to fail tabhi jab sab cables ek hi taraf ghoomein. Warna topological order jawab hai.

## Code likho

Input padho, `packOrder` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:pack-telescopes-only-when-flag-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: jo abhi ready hai use pack karna, ya gol ghoomte loop ko bhoolna.

**Parity wala order bina directed loop ki orientation hai.**
