## Samasya

**`B` rupaye ke andar best charm dhoondo aur usse paane wale hampers gino.**

```text
Input   Output
4 5     70 2
2 30
3 40
5 70
1 5
```

Item 1 aur 2 ki jodi aur akela item 3, dono 70 dete hain, to ginti 2 hai.

## Samasya samjho

- Hamper items ka set hai, har item zyada se zyada ek baar.
- Daam `B` se kam ho sakta hai.
- Ek jaise price aur charm wale items phir bhi alag items hain.

> **Note:** Ginti sirf best charm ki hai, saare hampers ki nahi.

## Hal tak pahuncho

### Example 1: teen items aur ek tie

Budget 4 aur items (2, 5), (2, 5), (4, 10). Pehle do milkar 10 dete hain, aur teesra akela bhi 10. Jawab 10 aur 2. Ek chhota item akela sirf 5 deta hai, wo nahi gina jaata.

**Kyun ye example?** Isme charm ka tie bhi hai aur chhote hampers bhi jinhe chhodna hai.

### Brute force

Har set banao, budget wale rakho, aur sabse bade charm wale gino. Limit par ye 2^100 sets hain.

### Optimal

`best[m]` zyada se zyada `m` daam me best charm hai, aur `ways[m]` usse paane wale sets ki ginti. Bina items ke khali set har `m` par charm 0, ek tareeka deta hai. Har item ke liye `m` ulta chalao. Use lene se `best[m - price] + charm` milta hai, `ways[m - price]` tareekon se. Bada ho to dono copy karo. Barabar ho to ways jodo. Warna purana jodi rakho. Kaam das lakh steps hai.

## Code likho

Input padho, `bestHampers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:best-gift-hamper-and-its-count-run]]

Time complexity O(n · B) hai aur extra space O(B) hai.

Aam galti: `ways` ko sirf `m = 0` par 1 rakhna jabki `best` har jagah 0 hai. Khali hamper har budget par valid hai.

**Optimal jawab ginne hain to har best value ke saath ginti rakho aur tie par jodo.**
