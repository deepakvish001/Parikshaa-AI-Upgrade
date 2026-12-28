## Samasya

**Marks ki ek line ko column aur row ki tarah rakho, koi mark badle bina.**

```text
Input      Output
2          (3,1) 64 71 58
3          (1,3) 64 71 58
64 71 58   (2,1) 90 35
2          (1,2) 90 35
90 35
```

Teen marks pehle 1 mark ki 3 rows bante hain, shape `(3,1)`, aur phir 3 marks ki 1 row, shape `(1,3)`.

## Samasya samjho

- `(n,)` ki ek axis hai, isliye wo na row hai, na column.
- `(n, 1)` mein pehla number rows ginta hai aur doosra columns.
- Andar ke numbers wahi rehte hain: `n x 1` aur `1 x n` dono `n` hain.

> **Note:** Bahut se taiyaar tools ko aisi table chahiye jisme har bachche ki ek row ho, chahe har ek ka ek hi mark ho. Isiliye column ki zaroorat itni baar padti hai.

## Hal tak pahuncho

### Example 1: line mein rakhi paani ki bottles

Bottles mein `[2, 5]` litre hai, shape `(2,)`. Purani axis ke baad nayi axis lagao to `[[2], [5]]`, shape `(2, 1)`. Pehle lagao to `[[2, 5]]`, shape `(1, 2)`.

**Kyun ye example?** Do hi numbers hon to har bracket dikhta hai: column mein har number ke aas paas chhota bracket hai, row mein sabke aas paas ek bada bracket.

### Brute force

Nayi lists banao, har mark ki ek chhoti list. Ye sahi hai, par Python mein saare 20,000 marks ek ek karke copy hote hain.

### Optimal

Numbers memory mein pehle se sahi kram mein hain. Sirf shape badalna hai, isliye 1 jagah wali axis jodo: column ke liye purani axis ke baad, row ke liye pehle. NumPy kuch copy nahi karta.

## Code likho

Input padho, `column_and_row` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) hai aur extra space O(1) hai.

Aam galti: Line ko khada karne ke liye `.T` lagana. `.T` axis ki adla badli karta hai, aur ek hi axis ho to badalne ko kuch nahi: `(n,)` waisa hi `(n,)` rehta hai.

**Shape mein ek number matlab line; table ko hamesha do chahiye.**
