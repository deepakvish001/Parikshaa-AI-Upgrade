## Samasya

**m + 40000 sawaalon me k sabse kamzor tijoriyan batao.**

```text
Input            Output
5 2              2 4
40 10 30 10 20
```

Do sabse kamzor tijoriyan 2 aur 4 hain, dono ki mazbooti 10, to number ke hisaab se likhi jaati hain.

## Samasya samjho

- `ask(i, c)` bas batata hai ki tijori `i` current `c` par khulti hai ya nahi.
- Ek exact mazbooti nikaalne me lagbhag 30 sawaal lagte hain.
- Limit me har tijori par ek test aur lagbhag 1300 poori searches aati hain.

> **Note:** Rakhi hui tijori se comparison me sirf mazbooti nahi, numbers ka bhi dhyan rakhna padta hai.

## Hal tak pahuncho

### Example 1: reject karne ke liye ek test kaafi

Maano k = 1 aur ab tak ka best tijori 5 hai, mazbooti 12. Tijori 8, bada number, ke liye current 11 poochho: band rahi to wo jeet nahi sakti. Tijori 2, chhota number, ke liye current 12 poochho: 12 par khulna tijori 5 ko harane ke liye kaafi hai.

**Kyun ye example?** Tie rule ki wajah se dono sawaalon me ek ka fark hai.

### Brute force

Har tijori ki exact mazbooti search karke sort karo. 80000 tijoriyon par lagbhag 2.4 million sawaal, 120000 se bahut zyada.

### Optimal

Dekhi hui k sabse kamzor ko mazbooti aur number ke order me rakho. Nayi tijori ko ek sawaal lagta hai ki wo unme aakhri ko harati hai ya nahi: number chhota ho to current wahi mazbooti, warna ek kam. Tabhi uski mazbooti binary search karke daalo. Random order me j-th tijori best k me hone ka chance k / j se zyada nahi, to expected searches lagbhag k guna (1 + ln(m / k)) hain, yahan kuch sau.

## Code likho

Input padho, `cheapestSafes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cheapest-safes-random-order-run]]

Time complexity O(m + k^2 log(m / k) log V) expected questions and work hai aur extra space O(m) hai.

Aam galti: 1 se m tak dekhna, jahan girti mazbootiyan har baar search karwati hain.

**Jo paas hai uske khilaaf sasta test, random order me, mehengi mehnat ko rare bana deta hai.**
