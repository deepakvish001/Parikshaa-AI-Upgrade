## Samasya

**Aise stalls kholo ki har khule ka zyada se zyada ek khula padosi ho, aur worth minus guard cost sabse bada ho.**

```text
Input       Output
5           17
5 6 1 4 4
1 2 2
2 3 1
3 4 3
3 5 9
```

Stall 1 aur 2 pair banate hain aur 2 dete hain. Stall 3 band rehta hai, to stall 4 aur 5 par koi guard nahi. Total 17 hai.

## Samasya samjho

- Lanes ek tree banati hain, to har stall ke neeche ka hissa alag hai.
- Guard tabhi lagta hai jab dono sire khule hon.
- Kuch na kholne se 0 milta hai, to jawab negative nahi hota.

> **Note:** Padosi wale niyam me child ke baare me yahi matter karta hai ki wo khula hai ya nahi, aur uska partner pehle se hai ya nahi.

## Hal tak pahuncho

### Example 1: ek centre aur teen leaves

Centre ki worth 10 lo aur leaves ki 2, 3 aur 9, saari lanes free. Centre ko leaf 9 ke saath pair karne se 19 milta hai, jabki centre band rakhne se 2 + 3 + 9 = 14. To jawab 19 hai.

**Kyun ye example?** Centre ke saath sirf ek leaf aa sakta hai, isliye partner chunna matter karta hai.

### Brute force

Stalls ke saare sets aazmao aur niyam todne wale hatao. 30000 stalls par ye namumkin hai.

### Optimal

Tree ko root karo. Har stall ke liye `closed`, `alone` (khula, koi child khula nahi) aur `gain` rakho, yani ek child se pair ka best extra. Pehle children process karo. Band parent har child ka best leta hai. Khula parent `closed[child]` leta hai, aur zyada se zyada ek child uski jagah `alone[child] - cost` de sakta hai. Sirf sabse bada antar rakho.

## Code likho

Input padho, `bestProfit` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mela-stalls-one-open-neighbour-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: aise child se pair banana jiska partner pehle se hai, jisse teen khule stalls ki chain ban jaati hai.

**Jab sirf ek child alag behave kar sakta ho, to har choice nahi, best antar rakho.**
