## Samasya

**Gino ki walk sach me kitni baar naali ki ek side se doosri side par jaati hai.**

```text
Input      Output
0 0 10 0   2
6
1 2
3 0
4 -1
5 0
6 -3
8 4
```

Chhe points ki sides hain: left, upar, right, upar, right, left. Naali wale points hata do to left, right, right, left bachta hai, jo do baar badalta hai.

## Samasya samjho

- `A` aur `B` sirf line tay karte hain. Naali un par rukti nahi.
- Naali ke upar wale point ki koi side nahi hoti.
- Ek kadam naali par khatam ho sakta hai, isliye akela kadam crossing nahi batata.

> **Note:** Crossing poori walk ki cheez hai, ek kadam ki nahi.

## Hal tak pahuncho

### Example 1: ek touch aur ek asli crossing

Naali ko x-axis maano aur points (0,3), (1,0), (2,3), (3,0), (4,-3) lo. Sides +1, 0, +1, 0, -1 hain. Zero hata kar +1, +1, -1 milta hai. Ek badlaav hai. Naali par pehli visit sirf touch thi.

**Kyun ye example?** Isme dono tarah ke zero hain: ek laut-ne wala aur ek paar jaane wala.

### Brute force

Naali se bahar wale har point ke liye pehle ke saare bahar wale points ki sides jama karo aur aakhri se milao. 40000 points ki walk me karib 800 million checks lagte hain, bahut slow.

### Optimal

`B - A` aur `P - A` ka cross product ek side par positive, doosri par negative aur line par zero hota hai. Points par ek baar chalo. `last` me sabse naya non-zero sign rakho. Jab naya non-zero sign `last` ka ulta ho, ek jodo. Values zyada se zyada 8 times 10^18 hain, to 64-bit integers exact rehte hain.

## Code likho

Input padho, `countCrossings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:peacock-crosses-garden-water-c-run]]

Time complexity O(n) hai aur extra space O(1) extra hai.

Aam galti: har kadam ko alag jaanchna, ya cross product decimal me nikalna. Double lagbhag 16 digits rakhta hai aur line se bahar wale point ko zero bata sakta hai.

**Aakhri aisi side yaad rakho jo zero nahi thi.**
