## Samasya

**Diye gaye row maxima, column maxima aur theek total wali stack heights banao.**

```text
Input     Output
1         2 3
4 2 12    2 2
3 2 2 1   0 2
2 3       0 1
```

3 chahne wali row aur 3 chahne wala column ek stack share karte hain. Ek 2 wali row aur 2 wala column doosra. 2 aur 1 wali bachi rows ko sabse unche column me stack milta hai. Inme 8 blocks lagte hain, aur 4 aur doosri tiles par jate hain.

## Samasya samjho

- Tile `(i, j)` ka stack zyada se zyada `min(r_i, c_j)` hai.
- Har row aur har column ko apni value tak pahunchne wala ek stack chahiye.
- Total 32 bits se bahut upar ja sakta hai.

> **Note:** Dono drawings tabhi sahi ho sakti hain jab unki sabse badi values barabar hon.

## Hal tak pahuncho

### Example 1: do rows aur teen columns

r = 4, 1 aur c = 4, 1, 1 aur V = 8 lo. Dono ka top 4 hai. Height 4: ek row aur ek column ek stack share karte hain. Height 1: ek row aur do columns, to do stacks. Sabse kam 4 + 1 + 1 = 6. Sabse zyada 4+1+1+1+1+1 = 9. 8 tak pahunchne ke liye 2 blocks un tiles par daalo jahan jagah hai.

**Kyun ye example?** Ek height par columns rows se zyada hain, to ek column ko sabse unchi row udhaar leni padti hai.

### Brute force

Heights ka har grid try karo. 5 by 5 grid me heights 3 tak bhi lagbhag 10^15 grids hain.

### Optimal

Pehle max r = max c check karo. Kisi height h ke liye, h chahne wali rows aur columns ko h ya usse unche stacks chahiye, aur theek h ka ek stack aisi zyada se zyada ek row aur ek column ko kaam aata hai. Isliye har h ke liye h guna badi ginti to lagegi hi. Ise paane ke liye zarooraton par bade se chhote chalo: same height ki row aur column jodo, aur bache hue ko sabse unche column ya row me bhejo. Sabse bada model har jagah min(r_i, c_j) rakhta hai. Kisi stack ko is limit tak badhane se koi maximum nahi badalta, to beech ka har total ban sakta hai: extra blocks tile dar tile daalo.

## Code likho

Input padho, `buildModel` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-drawings-exact-block-count-run]]

Time complexity O(n·m + n log n + m log m) hai aur extra space O(n·m) hai.

Aam galti: maxima ke do jodon me se bade ko sabse kam blocks maan lena.

**Sabse chhota aur sabse bada model nikaalo; beech me ek ek block badha sako to har total chalta hai.**
