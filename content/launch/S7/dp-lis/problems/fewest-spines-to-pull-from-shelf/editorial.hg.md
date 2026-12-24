## Samasya

**Kam se kam kitabein nikaalo taaki left se right motai kabhi ghate nahi.**

```text
Input       Output
5           2
9 4 6 5 6
```

9, 4, 6, 5, 6 me koi chaar kitabein kram me nahi, par 4, 6, 6 hain. To 3 rehti hain aur 2 nikalti hain.

## Samasya samjho

- Kitabein apni jagah rehti hain; tum sirf kuch nikaalte ho.
- Barabar motai saath saath ho sakti hai.
- Jawab nikaali gayi kitabon ki ginti hai.

> **Note:** Ek kitab wali shelf hamesha kram me hai.

## Hal tak pahuncho

### Example 1: aage ek moti kitab

Motai 8, 1, 3, 2, 4 lo. Har kitab par khatam chain 1, 1, 2, 2, 3 kitabon ki hai. Sabse badi 3 hai, to 5 - 3 = 2 kitabein nikalti hain.

**Kyun ye example?** Pehli kitab rakhne se lagbhag sab bigad jaata. Isse dikhta hai ki "fit ho to rakh lo" kaafi nahi.

### Brute force

Rakhne wali kitabon ka har set try karke kram check karo. 2000 kitabon par set bahut zyada hain.

### Optimal

Kam nikaalna matlab zyada rakhna. Rakhi hui kitabein aisi chain hain jo kabhi neeche nahi jaati. Har kitab ke liye pehle wali un kitabon ki best chain me 1 jodo jo moti nahi hain. Jawab `n` minus best chain hai.

## Code likho

Input padho, `booksToPull` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fewest-spines-to-pull-from-she-run]]

Time complexity O(n^2) hai aur extra space O(n) hai.

Aam galti: strict comparison lagana, jisse barabar kitabein bekaar me nikal jaati hain.

**Jab kam se kam hatane ko poochha jaaye, to zyada se zyada rakhna dhoondo.**
