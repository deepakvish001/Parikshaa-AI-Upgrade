## Samasya

**Har m ke liye batao kitni chitthiyan nikalne par do alag gaon ki m-m chitthiyan pakki hain.**

```text
Input     Output
3 4       6 8 10 -1
3 5 2
1 2 3 4
```

5, 3, 2 aur m = 2 me sabse kharab dher 5 + 1 + 1 = 7 hai, to 8 chitthiyan kaafi hain.

## Samasya samjho

- Chitthiyan bina dekhe nikalti hain, isliye sabse kharab order socho.
- m tak do gaon pahunchne chahiye, ek nahi.
- m chitthiyon wale do se kam gaon hon to jawab -1 hai.

> **Note:** Ginti 10^9 tak hai, to jawab ke liye 64 bits chahiye.

## Hal tak pahuncho

### Example 1: teen gaon, m = 3

Gaon me 6, 4, 4 chitthiyan aur m = 3. Badkismat postman saari 6 nikalta hai, phir har doosre gaon se 2: kul 10. 11th se kisi doosre gaon ki teesri chitthi aa hi jaati hai.

**Kyun ye example?** Sabse bada gaon m se bada hai, to use poora lena sabse zyada chitthiyan barbaad karta hai.

### Brute force

Har m ke liye saare gaon ka min(c, m - 1) jodo. Dono 30000 hon to 900 million steps.

### Optimal

Jo dher abhi kaam nahi karta, usme m ya zyada chitthiyan sirf ek gaon ki ho sakti hain. To sabse bada aisa dher ek gaon poora aur baaki se zyada se zyada m - 1 leta hai. Poora gaon sabse bada chunne se dher kabhi chhota nahi hota. Isliye is dher se ek chitthi zyada pakki hai, aur kam nahi. Counts sort karo, prefix sums rakho, aur m - 1 ya bade pehle count ko binary search se dhoondo.

## Code likho

Input padho, `twoBundles` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-post-office-two-full-bun-run]]

Time complexity O((k + q) log k) hai aur extra space O(k) hai.

Aam galti: ek group wala niyam, min(c, m - 1) ka jod plus ek, lagakar upar se m jod dena. Pehla poora gaon bahut zyada chitthiyan kha sakta hai.

**Pakka wale sawaal ka jawab wo sabse bada dher deta hai jo abhi bhi fail hota hai.**
