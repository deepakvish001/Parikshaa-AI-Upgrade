## Samasya

**Visits ke liye groups aur din chuno taaki payments plus grants sabse zyada ho.**

```text
Input     Output
4 4       36
5 2 7 1
1 10
1 6
3 8
2 4
```

Sabse achhe groups 10, 8 aur 4 hain, sabse achhe din 1, 2 aur 3, grants 5, 2 aur 7. Milakar 22 + 14 = 36.

## Samasya samjho

- Bina visit wala din grant nahi deta.
- Group `i` din `d_i` tak koi bhi din le sakta hai, uske baad ka kabhi nahi.
- Saari rakam 0 ya zyada hai, to ek aur visit se kabhi nuksaan nahi.

> **Note:** Payment sirf group par aur grant sirf din par nirbhar hai. Yahi alag hona poori chaabi hai.

## Hal tak pahuncho

### Example 1: sabse mehenga group sabse achhe din wala nahi

2 din lo, grants 100 aur 1, aur groups (2, 10) aur (1, 9). Sabse mehenga group grant ke liye din 1 chahega, par tab doosra group nahi aa sakta: 110. Sirf groups: dono aa sakte hain, 19. Sirf din: dono ka upyog ho sakta hai, 101. Jawab 120 hai, jahan pehla group din 2 par aata hai.

**Kyun ye example?** Payment aur grant ke jod se chunna fail hota hai; dono sides ko alag chunna chalta hai.

### Brute force

Din par din groups aur dino ke saare pairs aazmao, aa chuke groups ke set ke saath. Ye karib 2^n sets hain.

### Optimal

Ek schedule sabse achhe groups wala lo aur ek sabse achhe dino wala. Dono ko groups aur dino ke beech edges ki tarah banao. Har hissa path ya cycle hai, aur har ek par do me se ek schedule saare chune hue ends ko cover karta hai. To ek schedule dono sets tak pahunchta hai. Groups ke liye dino par upar chalo aur jab din `t` tak `t` se zyada groups hon to sabse chhota payment hatao. Dino ke liye aakhri din se neeche chalo aur jab chune hue din aa sakne wale groups se zyada hon to sabse chhota grant hatao.

## Code likho

Input padho, `bestSeason` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:apple-orchard-visit-day-bonus-run]]

Time complexity O((n + m) log(n + m)) hai aur extra space O(n + m) hai.

Aam galti: sabse bade grants jodna bina dekhe ki itni der se koi group aa bhi sakta hai.

**Jab match apne do ends ka paisa alag alag deta hai, to dono ends ko alag alag solve karo.**
