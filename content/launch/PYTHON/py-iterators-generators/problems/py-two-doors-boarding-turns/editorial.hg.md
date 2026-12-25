## Samasya

**Do gate ke passengers platform par kis order mein pahunchte hain?**

```text
Input              Output
2 1                11 12 21 13 14 22 15
5 11 12 13 14 15
2 21 22
```

Pehle ticket 11 aur 12, phir 21, phir 13 aur 14, phir 22. Agla main turn 15 leta hai aur wahan aur koi nahi milta. Side gate bhi khali hai, isliye kuch aur nahi judta.

## Samasya samjho

- `a` aur `b` ek turn mein zyada se zyada logon ki sankhya hai, pakki zaroorat nahi.
- Ek gate khali hone ke baad koi turn nahi gina jaata.

> **Note:** gate apne turn ke beech mein bhi khali ho sakta hai.

## Hal tak pahuncho

### Example 1: chhota side gate

`a = 1`, `b = 2`, main gate 4, 5, 6 aur side gate 9 lo. Main se 4 aata hai. Side se 9 aata hai, aur uska doosra `next` `StopIteration` raise karta hai. To main gate par bacha sab, 5 aur 6, jud jaata hai.

**Kyun ye example?** aadmi 9 aise turn mein liya gaya jo poora nahi hua, phir bhi use ginna hai.

### Brute force

Dono iterators ko lists banao aur baari baari slices kaato. Sahi aur chhota hai, par pehle dono queues store karni padti hain aur wo positions sambhalni padti hain jo iterator khud rakhta hai.

### Optimal

Dono gates par hamesha baari baari ghoomo. Ek turn mein `size` baar tak `next` call karo aur har ticket turant append karo. Pehla `StopIteration` matlab ye gate khatam: doosre iterator se answer ko `extend` karo, wo apna sab bacha hua de deta hai, aur return karo. Dono khali hon to `extend` kuch nahi jodta.

## Code likho

Input padho, `merge_gates` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m + s) hai aur extra space O(m + s) hai.

Aam galti: poora turn `[next(gate) for _ in range(size)]` se banana. Raise hone par list banti hi nahi, aur liye ja chuke log kho jaate hain.

**`next` jaise hi item de, use usi pal sambhal lo.**
