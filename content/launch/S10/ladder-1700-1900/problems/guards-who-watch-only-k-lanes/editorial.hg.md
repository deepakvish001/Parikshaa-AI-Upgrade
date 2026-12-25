## Samasya

**Har lane uske do siron me se ek ko do, taaki kisi junction ko `K` se zyada na mile, aur istemaal hue junctions ka kharch sabse kam ho.**

```text
Input       Output
5 2         9
5 9 9 4 7
1 1 1 4
```

`K = 2` ke saath junction 1 apni teen me se do lanes leta hai, aur junction 4 teesri lane apni child lane ke saath leta hai.

## Samasya samjho

- Junction ka kharch ek baar lagta hai agar wo kam se kam ek lane dekhta hai.
- Guard zyada se zyada `K` lanes dekhta hai, parent wali lane mila kar.
- Tree hone se faisla leaves se upar ki taraf liya ja sakta hai.

> **Note:** `K` ki limit ke bina ye edges ka aam sabse sasta cover hai; limit ye chunaav majboor karti hai ki kaunse children lene hain.

## Hal tak pahuncho

### Example 1: teen leaves wala star

Gate ka kharch 6, leaves 4, 9 aur 2, `K = 2`. Sirf leaves ka kharch 15. Gate par guard do sabse mehnge leaves, 9 aur 4, le leta hai, aur leaf 2 apni lane khud rakhta hai: 6 + 2 = 8.

**Kyun ye example?** Gate ko un children ko lena chahiye jinke apne guard sabse mehnge hain.

### Brute force

Har lane ke dono sire try karo. `2^(n−1)` chunaav bante hain.

### Optimal

Har junction `v` ke liye `free[v]` nikaalo, subtree ka kharch jab upar wali lane upar se dekhi jaaye, aur `held[v]`, jab `v` use dekhe. Pehle har child apni lane khud dekhe: `held[child]` ka jod. `v` par child lane lene se `held[child] − free[child]` bachta hai. To `v` par guard ho to sabse badi bachatein ghatao: `free` me `K` tak, `held` me `K − 1` tak, aur `c[v]` jodo. `free` me bina guard wale se bhi compare karo. Junctions `n` se 1 tak chalo, kyunki parent ka number chhota hai. Jawab `free[1]` hai.

## Code likho

Input padho, `minGuardCost` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:guards-who-watch-only-k-lanes-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: parent wali lane dekhte hue bhi guard ko children ke liye poore `K` de dena.

**Jab har node limited children le sakta hai, to sabse zyada faayde wale lo.**
