## Samasya

**Billing wale customers gino aur batao aakhri bill kab khatam hota hai.**

```text
Input   Output
5 2 3   3 10
0 10
1 4
2 5
3 2
6 1
```

Do counters customer 1 aur 2 ko turant lete hain. Customer 3 minute 5 tak, theek 3 minute rukta hai, jo chalta hai. Agle do ko bahut rukna padta. Teen ki billing hoti hai aur aakhri bill minute 10 par khatam.

## Samasya samjho

- `p` sabse lamba intezaar hai jo customer jhelta hai, aur theek `p` rukna theek hai.
- Jo customer laut jaata hai wo kisi counter par kuch nahi badalta.
- Doosra number sabse bada end time hai, aakhri customer ka end nahi.

> **Note:** Barabar jaldi khali hone wale counters me se koi bhi lo, jawab nahi badalta, kyunki sirf free times matter karte hain.

## Hal tak pahuncho

### Example 1: ek counter aur jaldbaaz doosra customer

Ek counter, p = 1, customers (0, 4), (2, 3), (3, 2). Pehla 4 par khatam. Doosre ko 2 rukna padta, wo laut jaata hai. Teesra 1 rukta hai, 4 par shuru, 6 par khatam. Do ki billing, aakhri end 6.

**Kyun ye example?** Isse dikhta hai ki jo chala gaya wo agle ko peeche nahi dhakelta.

### Brute force

Har customer ke liye saare k counters scan karo. Hazaron counters aur customers par ye billions steps hain.

### Optimal

Naye customer ke liye sirf sabse pehla free time chahiye, to saare free times min-heap me rakho jo k zeros se shuru hota hai. Start arrival aur top me bada hai. Start minus arrival p tak ho to top ko end time se badlo, customer gino, aur sabse bada end update karo.

## Code likho

Input padho, `billing` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:book-shop-counters-customers-w-run]]

Time complexity O(n log k) hai aur extra space O(k) hai.

Aam galti: counters baari baari dena, jo pehle khali ho use na lena.

**Jab baar baar sabse pehle free hone wali cheez chahiye, min-heap lo.**
