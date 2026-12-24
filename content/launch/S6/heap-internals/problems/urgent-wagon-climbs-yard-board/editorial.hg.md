## Samasya

**Board par ek due time jodo aur batao wo kis slot me rukta hai, aur naya board.**

```text
Input           Output
7 3             2
2 5 4 9 8 7 6   2 3 4 5 8 7 6 9
```

Due time 3 slot 8 me likha jaata hai. Upar slot 4 me 9 hai, to swap. Slot 2 me 5 hai, to phir swap. Slot 1 me 2 hai, jo pehle hai, to wagon slot 2 me rukta hai.

## Samasya samjho

- `board` array me rakha ek tree hai, aur sabse pehla time sabse upar hai.
- Naya wagon sirf upar ki taraf chalta hai.
- Upar barabar time mile to chadhna ruk jaata hai.

> **Note:** Baaki board ko chhedne ki zaroorat nahi. Jo wagon neeche aata hai wo aur bhi pehle wale time ke neeche hi rehta hai.

## Hal tak pahuncho

### Example 1: beech me rukne wali chadhaai

Board 1, 6, 3, 8, 9 aur x = 4 lo. Nayi value slot 6 me baithti hai, slot 3 ke neeche, jahan 3 hai. 3, 4 se bada nahi, to kuch nahi hilta. x = 2 hota to wo 3 ko paar karke 1 ke neeche, slot 3 me rukta.

**Kyun ye example?** Isse dikhta hai ki chadhaai sirf ek raaste par hoti hai aur kisi bhi unchai par ruk sakti hai.

### Brute force

n + 1 se 1 tak ke slots jama karo, unki values ko x ke saath sort karo aur upar se wapas likho. Ye isliye chalta hai kyunki raaste par ye values pehle se kram me thin.

### Optimal

Sirf naye slot se slot 1 tak ka raasta badal sakta hai. Jab tak parent strictly bada hai, nayi value ko usse swap karte raho. Raaste me lagbhag log n slots hain, to bhare board par bhi 20 se kam swaps.

## Code likho

Input padho, `addWagon` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:urgent-wagon-climbs-yard-board-run]]

Time complexity O(log n) for the insert, O(n) to read and print hai aur extra space O(1) beyond the board hai.

Aam galti: `>=` lagana, jisse naya wagon barabar wale ke upar chala jaata hai. Doosri galti 0 se shuru array me `i // 2` ko parent maanna.

**Heap me naye item ko sirf apne ancestors se muqabla karna hota hai.**
