## Samasya

**Diye gaye hafton ke baad gol garden kaisa dikhta hai, jab saare cells saath badalte hain?**

```text
Input     Output
1         X......
7 7 1     .......
X......   .......
.......   ..###..
...#...   .......
...#...   .......
...#...   .......
.......
.......
```

Teen paudhon ka column teen paudhon ki row ban jaata hai: siron ka sirf ek padosi hai, aur beech ke bagal ki mitti ke teen.

## Samasya samjho

- Baayan aur daayan kinara chhoote hain; upar aur neeche nahi.
- Pathar kabhi paudha nahi, na gina jaata hai na us par ugta hai.

> **Note:** ek hafte ke saare counts purane garden se aate hain.

## Hal tak pahuncho

### Example 1: seam ke paar

Ek row `#.#` lo, yaani `c = 3`. Dono paudhe peeche se chhoote hain, har ek ka sirf 1 padosi hai, to wo hat jaata hai. Beech ki mitti ke 2 padosi hain, wo mitti rehti hai. Agla hafta `...` hai.

**Kyun ye example?** isme column wrap dikhta hai, aur ye ki 1 padosi kaafi nahi.

### Brute force

Har cell par jaakar 8 jagah dekho. `20000` cells aur `30` hafte matlab Python mein har run par kareeb paanch million checks.

### Optimal

Paudhon ka 0/1 map rakho. Upar aur neeche zero ki ek ek row pad karo, phir padded map ko `-1, 0, 1` ke har jode se `np.roll` karo aur nau results jodo. Column roll se chahiye wala wrap milta hai; zero rows paudhon ko upar se neeche jaane se rokti hain. Padding kaato aur map khud ghata do. Do masks se naye aur bachne wale paudhe milte hain, `& ~stone` patharon ko bachata hai, aur `np.where` value `2` wapas rakhta hai.

## Code likho

Input padho, `grow` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(weeks * r * c) hai aur extra space O(r * c) hai.

Aam galti: jaana pehchaana rule chipka dena, jisme 4 padosi wala paudha marta hai.

**Padosi count khiski hui copies ka jod hai; har edge ka faisla soch kar karo.**
