## Samasya

**Tooti cables ke har set ke liye `v` se juda sabse door station batao.**

```text
Input   Output
5 3     12
1 2 3   12
2 3 4   12
2 4 2
4 5 6
3 0
3 1 1
5 1 1
```

Cable 1 kaatne se sirf station 1 hatta hai, to station 3 aur 5 ab bhi 12 door hain.

## Samasya samjho

- Ek report baad ki reports ke liye tree nahi badalti.
- Robot ka hissa tree ka ek juda hua tukda hai.
- Saare `k` ka sum chhota hai, jabki `q` bada.

> **Note:** To ek report ka kaam `k` ke saath badh sakta hai, `n` ke saath nahi.

## Hal tak pahuncho

### Example 1: nested cuts

1 par rooted path 1-2-3-4-5 lo, robot 3 par. 2 ke upar aur 5 ke upar wali cables kaato. Hissa station 2 se shuru hota hai, kyunki wahi 3 ke upar sabse paas ka cut hai, aur usme se station 5 nikal jaata hai. Bache stations 2, 3, 4.

**Kyun ye example?** Ek cut hisse ka top tay karta hai aur doosra usme chhed banata hai.

### Brute force

Har report ke liye `v` se search: 400 million steps.

### Optimal

Tree root karo aur stations ko depth-first kram me number do, to subtree ek range hai. Tooti cable ke neeche wale sire ko cut kaho. `v` ka ancestor wala sabse paas ka cut (ya root) top hai. Uski range me se andar ke cuts ki ranges hatao to zyada se zyada `k + 1` ranges bachti hain; cuts kram se dekho aur nested wale chhodo. Ek jaani-maani baat: vertices ke kisi bhi set me, uske sabse lambe raaste ka ek sira kisi bhi `v` se sabse door hota hai. To segment tree har block ke ye do sire rakhta hai, jo uske do hisson ke chhe candidate pairs se bante hain. Report me har block ke dono siron se `v` ko naapo aur maximum lo. Distance depth aur lowest common ancestor se milti hai.

## Code likho

Input padho, `farthestAfterCuts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cut-cables-farthest-working-st-run]]

Time complexity O((n + Σk log n) log n) hai aur extra space O(n log n) hai.

Aam galti: nested cuts bhoolna, ya `v` ke upar sabse ooncha cut lena.

**Tree se edges hatana, uske walk kram se ranges hatana hai.**
