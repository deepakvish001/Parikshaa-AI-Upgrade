## Samasya

**Ek notch chuno aur sab dishes ko kam se kam energy me wahan le jao.**

```text
Input      Output
3 12 2 1   4
1 2 4
```

Notch 2 par baaki do dishes 2-2 deti hain, total 4. Notch 4 par kharch 10 hota.

## Samasya samjho

- Jo dish milne wale notch se `d` notches peeche hai, wo `min(p·d, q·(M - d))` deti hai.
- Jab tak `d`, `floor(q·M/(p+q))` se bada nahi, wo forward jaati hai.
- Milne ka notch `M` me se koi bhi ho sakta hai, par `M` itna bada hai ki sab try nahi ho sakte.

> **Note:** Daam alag hon to circle ka batwara aadhe par nahi hota.

## Hal tak pahuncho

### Example 1: zero ke paar milna

M = 20, p = 1, q = 1 aur dishes 18, 19 aur 3 par lo. Notch 19 par kharch 1, 0 aur 4, total 5. Notch 18 par 0, 1 aur 5, total 6. Notch 3 par 5, 4 aur 0, total 9.

**Kyun ye example?** Sabse achha notch tabhi milta hai jab raaste notch 0 ko paar kar sakein.

### Brute force

Har notch try karke sab dishes jodo. Ye 10^9 guna 80000 steps tak hai. Sirf dish notches aise try karne me bhi 6.4 billion lagte hain.

### Optimal

Milne ka notch khiskao to har dish ka kharch seedhi lines me badhta ya ghatta hai. Wo upar sirf khud dish par mudta hai; split point par neeche mudta hai. Isliye minimum kisi dish notch par milta hai. Notches sort karo aur har ek plus `M` peeche jodo. `x = a[k] + M` ke liye `(x - M, x]` wali dishes har ek ko ek baar rakhti hain. Split tak doori wali forward, baaki backward. Dono blocks hain, unke kinare sirf aage badhte hain, aur prefix sums har block ka kharch turant dete hain.

## Code likho

Input padho, `leastEnergy` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:all-dishes-to-one-bearing-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: har dish ko chhote raaste se bhejna, saste raaste se nahi.

**Jis sum me upar wale modon ke beech sirf neeche wale mod hon, uska minimum upar wale mod par hota hai.**
