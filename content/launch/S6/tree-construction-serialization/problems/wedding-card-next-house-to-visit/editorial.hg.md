## Samasya

**Batao ki har ghar ke theek baad kis ghar ko card milta hai.**

```text
Input   Output
5       2 4 0 5 3
2 3
4 5
0 0
0 0
0 0
```

Order 1, 2, 4, 5, 3 hai. Ghar 4 ke baad naai ghar 5 jaata hai, aur phir wapas ghar 3, jo ghar 1 ka right ghar hai.

## Samasya samjho

- `left[h]` aur `right[h]` ghar `h` ke aage wale ghar hain, aur `0` matlab koi nahi.
- Ghar apni dono sides se pehle aata hai, aur poori left side right side se pehle.
- Jawab me har ghar ke liye ek number hai, ghar number ke order me.

> **Note:** Agla ghar aksar padosi nahi hota. Band gali ke baad raasta intezaar karte right ghar par kood jaata hai.

## Hal tak pahuncho

### Example 1: intezaar karta right ghar

Ghar 1 ka left 2 aur right 3 hai, aur ghar 2 ka sirf right ghar 4. Cards 1, 2, 4, 3 order me jaate hain. To ghar 1 se 4 ke jawab 2, 4, 0, 3 hain.

**Kyun ye example?** Ghar 4 se aage koi gali nahi, phir bhi wo aakhri nahi hai. Uska agla ghar 3 hai, jo tree me door hai.

### Brute force

Recursion se tree chalo, order ek list me rakho, aur usme se agla padho. Ye sahi hai, par 100000 gharon ki ek seedhi gali me recursion bahut gehri ho jaati hai.

### Optimal

Intezaar karte ghar stack par rakho, shuru me ghar 1. Ek ghar pop karo aur use pichhle ka agla banao. Phir uska right ghar aur uske baad left ghar push karo. Left ab upar hai, to poori left side right ghar se pehle nikalti hai.

## Code likho

Input padho, `nextHouses` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:wedding-card-next-house-to-vis-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: left ghar pehle push karna. Stack aakhri item pehle deta hai, to sides ulti ho jaati hain.

**Stack me jo baad me chahiye, use pehle push karo.**
