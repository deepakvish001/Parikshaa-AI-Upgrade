## Samasya

**Aise belts se, jo bheje gaye saman ka kuch nigal lete hain, sabse gareeb station ko jitna ho sake ameer banao.**

```text
Input    Output
3        5
12 1 5
2 1
```

T = 5 ke liye station 1 par 7 extra hain, to station 2 par 5 pahunchte hain. Station 2 par 1 extra hai jo belt nigal leta hai, aur station 3 par pehle se 5 hain. T = 6 par aakhri station kam reh jata hai.

## Samasya samjho

- Belt sirf ek direction me use hota hai.
- Loss zyada se zyada `w_i` hai, to `w_i` ya kam bhejne par kuch nahi pahunchta.
- Kisi ko kuch bhejna zaroori nahi.

> **Note:** `T` possible ho to har chhoti value bhi possible hai, isliye binary search.

## Hal tak pahuncho

### Example 1: zaroorat jo safar karti hai

Stocks 1, 2, 20 aur losses 3, 4 lo, T = 5 test karo. Station 1 ko 4 chahiye, to station 2 ko 4 + 3 = 7 bhejna hai. Station 2 par 2 hain aur use 5 rakhne hain, to use 3 + 7 = 10 chahiye. Station 3 ko 10 + 4 = 14 bhejna hai aur 6 bachte hain, kaafi.

**Kyun ye example?** Dikhta hai ki zaroorat har paar kiye belt ke loss se badhti hai.

### Brute force

Har belt par dono direction me har amount, har T ke liye try karo. 30000 stations aur 10^9 ke stocks par ye chal nahi sakta.

### Optimal

`T` fix karke station 1 dekho. Extra `s` hai to kaam ki baat sirf use poora right bhejna hai, aur `max(0, s − w)` pahunchta hai. `x` kam hai to station 2 ko `x + w` bhejna hoga. Dono haalat me station 2 ko bas ek signed number dikhta hai. Aakhir tak dohrao. `T` possible hai jab aakhri station par us number ke baad kam se kam `T` ho. Ek sweep linear hai, binary search lagbhag 30 guna. 64 bits lo: zarooratein judti jati hain.

## Code likho

Input padho, `bestStock` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:leaky-belts-fill-every-station-run]]

Time complexity O(n log(max a)) hai aur extra space O(1) besides the input hai.

Aam galti: `w` se chhote extra me se `w` ghatana, jisse bina wajah zaroorat ban jati hai.

**Line me left ki poori kahani ek signed number me aa jati hai.**
