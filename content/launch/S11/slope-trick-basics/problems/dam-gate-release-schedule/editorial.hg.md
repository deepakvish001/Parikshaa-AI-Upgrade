## Samasya

**n din ke liye dam ka sabse sasta release plan nikaalo.**

```text
Input     Output
4 0       8
5 0 9 0
1 4 2 3
9 9 3 9
1 1 2 1
2 5 1 6
```

Dam khaali se shuru hota hai. Din 3 par itna paani aata hai jo rakha nahi ja sakta, to kuch flood kharch tay hai. Best plan 5 deta hai.

## Samasya samjho

- Release 0 se lekar maujood paani tak koi bhi whole number ho sakta hai.
- Release ke baad dam me zyada se zyada `c_i` rehta hai.
- Dono penalty `d_i` se har unit ke antar par lagti hain.

> **Note:** Plan hamesha hota hai, kyunki extra paani kharch dekar chhoda ja sakta hai.

## Hal tak pahuncho

### Example 1: kal ke liye bachana

0 se shuru, din 1 par 3 unit aata hai aur demand 0, din 2 par demand 3, q = 9 aur p = 1. Saare 3 unit rakhne se dono din kharch nahi.

**Kyun ye example?** Sirf aaj ki zaroorat poori karna best se bahut door ho sakta hai; aage ka socho.

### Brute force

Har paani ki matra ka kharch table me rakho. Matra 10^9 tak ho sakti hai, to ye namumkin hai.

### Optimal

f(x) wo sabse kam kharch hai jab x unit bache. Ye convex hai, range 0 se R. Ise slope aur length wale tukdon me rakho. Zyada chhodna p ke rate par flood kharch banta hai, to koi slope -p se neeche nahi: -p ya usse chhote slope wale tukde badal do. Plan se kam rakhne par pehle d unit q ke rate par padte hain, to (q, d) tukda jodo. Total length R = purana R + r honi chahiye, to slope -p se bharo ya sabse chhote slopes kaato. Phir R ko c tak lane ke liye sabse bade slopes kaato aur end point ki value theek karo. Aakhir me chadhte tukde ghatao.

## Code likho

Input padho, `damCost` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:dam-gate-release-schedule-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: har din bas demand chhodna, ya ye bhoolna ki capacity cut se end point ki value badalti hai.

**Jab range ke dono sire hilte hon, to convex function ko sorted slope tukdon me rakho.**
