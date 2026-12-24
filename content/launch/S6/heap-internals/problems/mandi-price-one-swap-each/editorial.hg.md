## Samasya

**Supervisor ka ek round chalao aur swaps aur aakhri daam batao.**

```text
Input           Output
7               3
9 7 8 6 5 1 2   1 5 9 6 7 8 2
```

Spot 3 par 1 upar aata hai. Spot 2 par 5 upar aata hai. Spot 1 par neeche ka sabse sasta ab 1 hai, to wo bhi upar aata hai. Teen swaps.

## Samasya samjho

- `price` spot ke hisaab se rakhe hain, aur spot `i` ke neeche `2i` aur `2i + 1` hain.
- Har visit par zyada se zyada ek swap hota hai.
- Sirf spot `1` se `n / 2` ke neeche koi spot hota hai.

> **Note:** Round neeche se upar chalta hai, isliye sabse sasta daam hamesha spot 1 tak pahunchta hai. Baaki spots ka kram me hona zaroori nahi.

## Hal tak pahuncho

### Example 1: aisa round jo ek joda ulta chhod deta hai

Daam 7, 1, 4, 2, 3 lo. Spot 2 par 1 hai, neeche ke 2 aur 3 se sasta: swap nahi. Spot 1 par 7 hai aur neeche sabse sasta 1: swap. Line 1, 7, 4, 2, 3 banti hai, aur 7, 2 ke upar hi rehta hai.

**Kyun ye example?** Isse poora heap banane se farq dikhta hai, jahan 7 aur neeche jaata.

### Brute force

Spots ki dictionary se wahi karo jo story kehti hai: spots ko bade se chhote sort karo, bachche likho aur sabse saste se swap karo.

### Optimal

`i` ko `n / 2` se 1 tak chalao. Child `2i` chuno, ya `2i + 1` agar wo strictly sasta hai. Child spot `i` se strictly sasta ho to swap karke gino. Ye aadhe spots par ek pass hai.

## Code likho

Input padho, `oneRound` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mandi-price-one-swap-each-run]]

Time complexity O(n) hai aur extra space O(1) beyond the list hai.

Aam galti: neeche gaye bechne wale ke peeche jaana, jo heap build ki aadat hai. Doosri galti spot 1 se upar ki taraf chalna.

**Neeche se upar wala pass tabhi heap banata hai jab har value jitna chahe neeche ja sake.**
