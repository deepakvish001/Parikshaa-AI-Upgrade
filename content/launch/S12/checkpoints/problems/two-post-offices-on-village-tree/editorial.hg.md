## Samasya

**Tree par do post offices aise rakho ki letters ki total doori sabse kam ho.**

```text
Input     Output
4         2
1 1 1 1
1 1
2 1
3 1
```

Chaar gaon line me hain; beech ki sadak kaatne par do-do gaon ke do hisse, har ek ka kharcha 1.

## Samasya samjho

- Har gaon apna paas wala office use karta hai.
- Letters aur road length dono weights hain.
- Kharche ke liye 64 bit chahiye.

> **Note:** Ek office wale gaon ek connected hissa banate hain, to ek sadak dono hisson ko alag karti hai.

## Hal tak pahuncho

### Example 1: bhaari sire wali line

Gaon 1 se 4 line me, 1 km sadakein aur letters 1, 1, 1, 9. Sadak 3-4 kaato: gaon 4 apna office leta hai, baaki teen gaon 2 use karte hain, kharcha 2. Ye har doosre cut se behtar hai.

**Kyun ye example?** Ek bhaari gaon akela office deserve kar sakta hai.

### Brute force

Gaon ke saare pairs try karna lagbhag n³ hai.

### Optimal

`v` ke upar ki edge kaato. Neeche ke hisse me median `v` se heavy path par sabse gehra gaon hai jiske paas `v` ke aadhe se zyada letters hain. Upar ke hisse me pehle `v` ka sabse gehra ancestor `a` dhoondo jo `v` ke letters hatane ke baad bhi aadhe se zyada rakhta ho; phir `a` ka us raaste se hata child aadhe se zyada rakh sakta hai, to uska heavy path follow karo. Dono par binary search karo. Kharcha median se saare gaon tak ki doori ka jod hai, minus doosri taraf ka hissa.

## Code likho

Input padho, `cheapestTwo` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-post-offices-on-village-tr-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: upar ka median hataye gaye letters ko ginte hue dhoondna.

**Tree par do offices ek edge se alag do medians hain.**
