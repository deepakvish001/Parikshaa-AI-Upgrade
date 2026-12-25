## Samasya

**Ek stove ke liye orders aur tiffin ke liye zyada se zyada ek order chuno, taaki paisa sabse zyada mile.**

```text
Input    Output
4 5      18
8 2 2
9 1 3
10 1 4
1 5 1
```

Sample 1 me tiffin 10 rupaye wala order leta hai, aur minute 2 aur 5 par pake do orders 4 aur 4 jodte hain.

## Samasya samjho

- `f` wo minute hai jab order ready hota hai, 0 se gina hua, sirf uska pakane ka time nahi.
- Chhode order ka koi nuksaan nahi.
- Tiffin wala order stove ka minute nahi leta aur kuch nahi khota.

> **Note:** Sirf knapsack kaafi nahi, kyunki paisa is par depend karta hai ki order kab paka.

## Hal tak pahuncho

### Example 1: stove par do orders

Order X 4 minute leta hai aur har minute 1 khota hai; order Y 1 minute leta hai aur 3 khota hai. X pehle: nuksaan 4 + 15 = 19. Y pehle: 3 + 5 = 8. Y ka t / d chhota hai, 1/3 banaam 4.

**Kyun ye example?** Yahi swap pakane ka kram tay karta hai.

### Brute force

Tiffin ke liye har order aur pakaye orders ka har set try karo, asli limits par karib 2^500 sets.

### Optimal

Do padosi a aur b ko swap karo: a pehle hona chahiye jab `t[a] * d[b] < t[b] * d[a]`. Ye kram baaki orders par depend nahi karta, to sab ek baar sort kar lo. Phir orders ek-ek karke us table me lo jo stove ke free hone wale minute par hai: chhodo, `v - d * j` me pakao, ya tiffin bacha ho to `v` me do. Do tables yaad rakhti hain ki tiffin use hua ya nahi.

## Code likho

Input padho, `mostMoney` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:night-canteen-cooling-orders-o-run]]

Time complexity O(n log n + n · T) hai aur extra space O(T) hai.

Aam galti: sabse mehenge order ko seedha tiffin me daalna. Best tiffin order aksar wo hota hai jo pakane me bura hai: lamba ya tezi se girne wala.

**Jab kamaai khatam hone ke time par ho, to swap se kram nikaalo, phir knapsack se chuno.**
