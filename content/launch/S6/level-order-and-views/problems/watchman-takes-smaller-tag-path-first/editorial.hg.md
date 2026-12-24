## Samasya

**Tags mark hone ke kram me do, jab hamesha chhota child pehle liya jaata hai.**

```text
Input             Output
7                 5 3 4 9 8
5 8 3 -1 -1 9 4
```

Watchman 5 mark karta hai, phir 3 leta hai kyunki wo 8 se chhota hai. 3 ke neeche 9 se pehle 4. Aakhir me 8.

## Samasya samjho

- Saare tags alag hain, to chhota wala saaf hai.
- Akela raasta seedha follow hota hai.
- Junction pehli baar pahunchte hi mark hota hai.

> **Note:** Ye preorder walk hai jisme left aur right ki jagah chhota aur bada aa gaye hain.

## Hal tak pahuncho

### Example 1: do levels par choice

`2 9 4 1 -1` lo. 2 mark karo. Children 9 aur 4 hain, to pehle 4, jiska koi raasta nahi. Phir 9, phir uska child 1. Jawab 2 4 9 1.

**Kyun ye example?** Upar chhota child right par hai, to hamesha left jaana fail hota hai.

### Brute force

Recursion karke har baar dono children ko tag se sort kar sakte ho. Sahi hai, par bahut lambi line par recursion bahut gehri ho jaati hai.

### Optimal

Stack me watch post rakho. Upar wala junction pop karke mark karo. Uske children dekho. Pehle bada tag push karo, phir chhota. Ab chhota upar hai, to wo aur uski poori side bade wale se pehle khatam hoti hai. Har junction ek baar push hota hai.

## Code likho

Input padho, `watchRound` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:watchman-takes-smaller-tag-pat-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: chhota tag pehle push karna. Stack ulte kram me lautata hai.

**Stack me jo pehle chahiye use aakhir me push karo.**
