## Samasya

**Zyada se zyada `k` khareed-bikri saudon se sabse bada total profit nikaalo, ek waqt me ek hi bakri.**

```text
Input               Output
6 2                 130
20 70 30 40 10 90
```

20 par khareed kar 70 par bechne se 50 milte hain. 10 par khareed kar 90 par bechne se 80. Do saude 130 dete hain.

## Samasya samjho

- Sauda matlab ek khareed aur baad me ek bikri. Saude kabhi overlap nahi karte.
- `k` ek limit hai, target nahi. Kuch na karne se 0 milta hai.
- `k` 10^9 tak ho sakta hai, jo dino se bahut zyada hai.

> **Note:** `k` bahut bada ho sakta hai, isliye solution ki pehli line me use chhota karo.

## Hal tak pahuncho

### Example 1: chadhai ke beech ek girawat

Daam 10, 50, 40, 90 lo aur ek sauda. Do chadhaiyan 40 aur 50 ki hain. Ek sauda ho to 10 par khareed kar 90 par becho, 80 milte hain, girawat ke upar se. Do saude hon to dono chadhai lekar 90 milte hain.

**Kyun ye example?** Isse dikhta hai ki jawab sirf sabse badi chadhaiyan nahi hai. Limit tay karti hai ki do chadhai jodni hain ya nahi.

### Brute force

Har din aur sauda ginti ke liye bechne ka har aage ka din aazmao. Ye O(n² · k) hai, 3000 din par arbon steps.

### Optimal

Din ba din chalo. Har sauda ginti j ke liye `hold[j]` wo sabse bada paisa hai jab deal j ki bakri paas hai, aur `free[j]` zyada se zyada j poore saudon ke baad ka. Khareedne se `free[j-1]` se `hold[j]` banta hai. Bechne se `hold[j]` se `free[j]`. Har sauda do din leta hai, to `k` ko `n/2` tak rakho. Kaam O(n · n/2) reh jata hai.

## Code likho

Input padho, `bestProfit` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-cattle-fair-limited-de-run]]

Time complexity O(n · min(k, n/2)) hai aur extra space O(min(k, n/2)) hai.

Aam galti: input ke `k` jitna array seedha bana dena. `k` 10^9 ho to memory khatam ho jati hai.

**Saude gino, haath me cheez hai ya nahi ye rakho, aur k ko aadhe dino se aage mat jaane do.**
