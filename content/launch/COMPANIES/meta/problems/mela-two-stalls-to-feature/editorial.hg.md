## Samasya

**Alag kind ke do stall, kam se kam g door, unka sabse bada score aur pair batao.**

```text
Input       Output
5 2 1       14 2 4
8 9 4 7 6
1 2 1 1 2
```

Stall 2 aur 4 se 9 + 7 - 2 = 14 milta hai. Stall 1 aur 5 se sirf 10, aur stall 3 aur 5 se 8.

## Samasya samjho

- Pair ki do kinds alag honi chahiye.
- Gap `j - i` kam se kam `g` ho, aur gap ki har jagah par `c` katta hai.
- Score negative ho sakta hai, to `NONE` bure score se alag cheez hai.

> **Note:** Sirf ek best left stall kaafi nahi, kyunki uski kind stall j jaisi ho sakti hai.

## Hal tak pahuncho

### Example 1: ek mazboot kind

Ratings 10, 8, 9, kinds 1, 2, 1, gap 1 aur cost 0 lo. Teesre stall ke liye best left stall uski hi kind ka hai, to use 8 wala stall lena padta hai aur score 17 banta hai.

**Kyun ye example?** Isse dikhta hai ki doosri kind ka second best kyun chahiye.

### Brute force

Saare allowed pairs try karo. 50000 stalls par ye ek billion se zyada pairs hain.

### Optimal

Score ko `(rating[i] + c*i) + (rating[j] - c*j)` likho. `j` badhne par stall `j - g` use karne layak hota hai. Best left hissa uski kind ke saath rakho, aur kisi doosri kind ka best bhi. Dono me se zyada se zyada ek stall `j` se takrata hai, to doosra sahi hai.

## Code likho

Input padho, `bestPair` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mela-two-stalls-to-feature-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: do sabse bade left hisse rakhna bina ye dekhe ki unki kinds alag hain.

**Jab ek group mana ho, to do alag groups ke best rakho.**
