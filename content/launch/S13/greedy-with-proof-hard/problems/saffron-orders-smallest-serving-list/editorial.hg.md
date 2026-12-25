## Samasya

**Order numbers ki wo sabse chhoti list batao jisme har order waqt par khatam ho.**

```text
Input   Output
5       2 1 3 5 4
2 9
1 2
3 6
1 9
2 8
```

Order 2 minute 2 tak khatam hona chahiye, to 2 minute wala order 1 pehla nahi ho sakta. Orders 2, 1 aur 3 ke baad minute 6 hai, aur order 5 ko minute 8 tak ka waqt chahiye. Isliye order 4 aakhir me jaata hai.

## Samasya samjho

- `d_i` order ke ant ki limit hai, shuruaat ki nahi.
- Saare orders minute 0 par ready hain, to table kabhi rukti nahi.
- Lists number se compare hoti hain, pehli jagah pehle.

> **Note:** Packing times sirf 1, 2 aur 3 hain. Solution me yahi chhota set kaam aata hai.

## Hal tak pahuncho

### Example 1: deadlines se pehle ka slack

Order 1 ko 2 minute, deadline 20; order 2 ko 1, deadline 9; order 3 ko 3, deadline 5; order 4 ko 2, deadline 6. Deadline ke kram me ants 3, 5, 6 aur 8 hain, to slack 2, 1, 3 aur 12 hain. Order 1 ko pehle ki har deadline par slack 2 chahiye, par order 4 ka sirf 1 hai. Order 2 ko 1 chahiye, to wo pehle jaata hai.

**Kyun ye example?** Yahan sabse urgent order ka slack kaafi hai. Mana doosra karta hai.

### Brute force

Saari lists try karna namumkin hai. Har step par saare slack dobara nikaalna `n^2` steps hai, 2.5 billion.

### Optimal

Agar koi list chalti hai, to deadline wala kram bhi chalta hai. To order `i` tabhi agla ho sakta hai jab har pehle wali deadline (baaki orders ki) ka slack kam se kam `p_i` ho. Use lene se slack sirf wahin ghat-ta hai. Teeno times ke liye pehli kam slack wali deadline ek border hai, aur uske tak ka har order allowed hai. Sums, sabse chhote prefix sums aur sabse chhote numbers wala tree ise `O(log n)` me dhoondhta hai.

## Code likho

Input padho, `servingList` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:saffron-orders-smallest-servin-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: Sirf sabse urgent order check karna.

**Sabse chhoti list banane ke liye theek pata hona chahiye ki kaunse agle steps safe hain.**
