## Samasya

**`gone` ke racks hatne ke baad bache charts ke tops padhne ke order me batao.**

```text
Input   Output
5       3
2 3     1 4 5
4 5
0 0
0 0
0 0
1
2
```

Sirf rack 2 jaata hai. Uske children 4 aur 5 ka parent chala gaya, to wo tops bante hain. Rack 1 top rehta hai aur rack 3 uske neeche. Jawab 3 tops: 1, 4, 5.

## Samasya samjho

- `left` aur `right` har rack ke neeche wale racks dete hain; 0 matlab koi nahi.
- Top wo rack hai jo bachta hai aur jiske theek upar koi bacha parent nahi.
- Rack hatane se uske neeche wale racks kabhi nahi hatte.

> **Note:** Rack numbers se padhne ka order pata nahi chalta, isliye tops ko number se sort karna galat jawab deta hai.

## Hal tak pahuncho

### Example 1: chain ke beech ka rack hatana

Racks ki chain 1, 2, 3, 4 lo aur rack 2 aur 4 hatao. Rack 1 top hai. Rack 2 gaya. Rack 3 hate rack ke neeche tha, to top hai. Rack 4 gaya. Tops 1 aur 3 hain.

**Kyun ye example?** Isse dikhta hai ki sirf theek upar wala rack faisla karta hai, poora raasta nahi.

### Brute force

Har rack ka parent saare racks scan karke dhundo aur removed list me khojo. Phir tops ko unke raaste se sort karo. Sahi hai par quadratic.

### Optimal

Hate racks ko true-false array me rakho, to ek sawaal ek step ka hai. Rack 1 se apne stack se chalo. Right child pehle push karo aur phir left, taaki left pehle padha jaaye. Child push karte waqt yaad rakho ki uska parent hata hai ya nahi. Jo rack padha jaaye, bacha ho aur ye mark ho, wo top hai. Har rack ek baar, to time O(n + k).

## Code likho

Input padho, `chartTops` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-library-racks-after-re-run]]

Time complexity O(n + k) hai aur extra space O(n) hai.

Aam galti: simple list se poochna ki rack hata hai ya nahi. Das racks par theek, saath hazaar par bahut slow.

**Node naya tree shuru karega ya nahi, ye sirf parent par nirbhar hai, to wahi ek baat neeche bhejo.**
