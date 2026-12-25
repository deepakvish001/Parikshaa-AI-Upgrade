## Samasya

**Cards ke sabhi lagataar hisson me sabse bada product batao.**

```text
Input          Output
6              6
2 3 -1 4 0 5
```

Hissa 2, 3 ka product 6 hai. -1 jodne par product negative ho jaata hai, isliye koi doosra hissa isse bada nahi.

## Samasya samjho

- Hissa lagataar hona chahiye aur usme kam se kam ek card chahiye.
- Zero apne hisse ka product 0 kar deta hai.
- Products ki limit ki wajah se 64-bit integers safe hain.

> **Note:** Sabse bada sum nikaalne me ek chalti value kaafi hai. Product me nahi, kyunki minus sign buri value ko bahut achhi bana sakta hai.

## Hal tak pahuncho

### Example 1: door-door do negatives

Cards -2, 3, -4 lo. -2 ke baad high aur low -2 hain. 3 par chunaav 3 aur -6 hain, to high 3 aur low -6. -4 par chunaav -4, -12 aur 24 hain, to high 24 ho jaata hai. Jawab 24 hai.

**Kyun ye example?** Jeetne wali value sabse chhote product se aayi, jise sirf sabse bada rakhne wala program phenk deta.

### Brute force

Har card se shuru karke aage guna karte jao. 100000 cards par ye karib 5 billion multiplications hain.

### Optimal

Har hissa kisi card par khatam hota hai. Card `x` par wahan khatam hone wala sabse achha hissa ya to akela `x` hai ya `x` guna pichle card par khatam hone wala hissa. `x` positive ho to pehle ka sabse bada product kaam aata hai; negative ho to sabse chhota. Isliye dono rakho, purane values se teeno chunaav banao, aur sabse bada `high` yaad rakho. Zero dono ko apne aap 0 kar deta hai. Interviewer aage wo hissa bhi pooch sakta hai, jiske liye har value kahan se shuru hui ye yaad rakho.

## Code likho

Input padho, `bestProduct` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-best-product-of-stretc-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: pehle `high` badalna aur phir naye `high` se `low` nikaalna. Kuch bhi badalne se pehle dono purane products bacha lo.

**Product me maximum ke saath minimum bhi chalao.**
