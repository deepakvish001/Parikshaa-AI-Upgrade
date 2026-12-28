## Samasya

**Dekhi hui petiyon se Ramdin ka chhupa rule seekho aur nayi petiyon ke liye unka shabd batao, kam se kam 88 percent baar sahi.**

```text
Input              Output
1                  1 0 1 1 1 1 1 0
8 1 24 2 8
0.56956 3145.2 0
0.5756 3452.2 0
1.5533 2014.2 0
1.0432 964.77 0
0.30062 4279.6 0
0.87312 2400.1 1
0.45434 8505 0
1.4473 3980.4 1
1.7145 1895.6 0
1.3016 1197.6 0
2.2855 4311.1 1
1.4653 1671.1 0
0.51288 4548.6 0
0.74435 3986.9 0
0.6222 2837.1 1
0.66769 1583.3 1
0.82479 6431.8 0
0.57247 992.16 1
1.7933 1949.9 0
1.4618 2269.2 1
1.5016 3681.6 1
0.8484 1487.4 1
2.5754 10903 1
4.2838 4547.8 0
2.0637 8246.7
1.4374 1361.6
1.5671 7027.9
1.1942 3747.9
2.1979 4146.6
0.72645 3005.5
0.72791 3354.2
1.5582 16142
```

24 dekhi hui petiyon se mila rule saari 8 nayi petiyon ka sahi shabd deta hai.

## Samasya samjho

- Columns ke naam nahi hain aur units bahut alag hain.
- Har case nayi notebook hai, isliye ek ki baat doosre mein kaam nahi aati.
- Score poori file par ek hi accuracy hai.

> **Note:** 100 mein se lagbhag 4 shabd galti se bole gaye hain. Har training shabd ke peeche bhaagne se rule bigadta hai, sudharta nahi.

## Hal tak pahuncho

### Example 1: weight aur price

Petiyan (weight, price) = (10, 20), (100, 200), (10, 80), (100, 50) lo. Pehli do "dukaan" hain. Na weight unhe alag karta hai na price. Ratio price/weight 2, 2, 8, 0.5 hai: "dukaan" 2 ke aas paas ka hissa hai, aur 0.5 aur 8 dono "juice" hain.

**Kyun ye example?** Isme rule beech ka hai. Ratio par ek cut se kaam nahi banta, ek hisse se banta hai.

### Brute force

Har jodi ka ratio aur product banao aur 16 barabar groups ke saare lagataar tukde aazmao. Bar paar ho jaata hai, par kinare mote rehte hain.

### Optimal

Log mein kaam karo, jahan ratio ek farq hai aur product ek jod. Har naye column ko sort karo. Row ko +1 do jab shabd 1 ho aur -1 jab 0 ho: sabse achha andar wo tukda hai jiska sum sabse bada ho, jo running sum mein se ab tak ki sabse chhoti value ghatane se milta hai. Yahi "andar matlab 0" ke liye karo. Sabse zyada sahi shabdon wala naya column rakho.

## Code likho

Input padho, `sort_crates` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(d^2 · n log n) hai aur extra space O(d^2 · n) hai.

Aam galti: Saare raw columns nearest-neighbour ya seedhi-line rule ko dekar use tune karte rehna. Signal ek jodi mein hai, baaki columns sirf shor jodte hain.

**Bade model se pehle pucho ki insaan kaunse do numbers jodkar dekhta.**
