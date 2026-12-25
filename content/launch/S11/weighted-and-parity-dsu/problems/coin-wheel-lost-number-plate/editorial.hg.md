## Samasya

**Sabse bada possible wheel size update rakho, aur batao ki do linked coins me kitne steps hain.**

```text
Input     Output
4 6       0
1 1 2 5   0
1 2 3 4   -9
2 3 1     6
1 1 3 3   3
2 3 1     ?
2 1 4
```

Coins 1, 2 aur 3 ko 0, 5 aur 9 milta hai. 1 se 3 wala note 3 steps kehta hai, par numbers 9 kehte hain. Farak 6 hai, to K ko 6 divide karna hoga, aur sabse bada 6 hai.

## Samasya samjho

- Ek note do slots ka difference K ke modulo me fix karta hai, seedhe number ki tarah nahi.
- Loop na ho to har K fit hota hai, isliye note ke baad jawab `0` hai.
- K sirf chhota ho sakta hai, bada kabhi nahi.

> **Note:** Coin se usi coin tak `d` steps wala note akela hi bata deta hai ki K, `d` ko divide karta hai.

## Hal tak pahuncho

### Example 1: triangle me teen coins

Notes lo: 1 se 2 tak 4 steps, 2 se 3 tak 4 steps, aur 1 se 3 tak 3 steps. Chain coin 3 ko 8 par rakhti hai, aakhri note 3 par. Farak 5 hai, to K 5 hai, aur coin 1, coin 3 se 2 steps aage hai.

**Kyun ye example?** Kam steps wala note galat nahi hai. Wo sirf dikhata hai ki wheel itna chhota hai ki chakkar lag jaata hai.

### Brute force

Har line ke baad graph chalkar saare coins ke numbers dobara banao, phir saare notes par gcd lo. 30000 lines par ye lagbhag ek billion steps hai.

### Optimal

Union-find banao jisme har coin apne parent se seedhi doori rakhe. Note par dono roots aur dooriyan `pa`, `pb` nikaalo. Roots alag hon to chhota tree latkao aur uske root ko doori `pa + d - pb` do, doosri taraf latkao to sign ulta. Roots same hon to farak `pa + d - pb` hai; `g = gcd(g, m)` karo. Same group ka sawaal `pb - pa` hai, aur `g` zero na ho to modulo `g`. Dooriyan lagbhag `3 · 10^13` tak jaati hain, isliye 64 bits lo.

## Code likho

Input padho, `wheelLog` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:coin-wheel-lost-number-plate-run]]

Time complexity O(q log n) hai aur extra space O(n) hai.

Aam galti: Farak wale note ko jhootha maan kar phenk dena. Har note sach hai; K ke baare me sirf wahi farak batata hai.

**Modulus anjaan ho to har loop ek clue hai: farak ka gcd lo.**
