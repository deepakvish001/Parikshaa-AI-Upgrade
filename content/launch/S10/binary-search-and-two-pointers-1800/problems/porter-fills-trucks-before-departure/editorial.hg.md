## Samasya

**Wo sabse chhoti tokri batao jisse kam se kam k trucks nikalne se pehle bhar jaayein.**

```text
Input   Output
4 3     3
9 2
4 3
6 6
24 16
```

3 boriyon ke chakkar se 4, 6 aur 24 boriyon wale trucks ko 2, 2 aur 8 minute lagte hain aur wo 2, 4 aur 12 par poore hote hain, sab time par.

## Samasya samjho

- Ek chakkar ek hi truck ke liye hai, to truck `i` ko `w[i] / x` chakkar (upar round) chahiye.
- Theek minute `d[i]` par khatam karna time par hai.
- `-1` tab hai jab har truck ke ek chakkar se bhi `k` trucks full na hon.

> **Note:** Badi tokri me chakkar kabhi badhte nahi, to haan wale sizes upar ek block banate hain.

## Hal tak pahuncho

### Example 1: pehle chuna gaya lamba truck

Chakkar 5, 2, 2 aur nikalne ka time 5, 6, 7, `k = 2` lo. Pehla fit: clock 5. Doosre se 7, jo 6 ke paar hai, to sabse lamba 5 hatao: clock 2. Teesre se 4, fit. Do trucks full.

**Kyun ye example?** Isse dikhta hai ki naya truck hi hamesha hatana nahi hota.

### Brute force

Har size aur trucks ka har set aazmao. Ye `2^n` ki tarah badhta hai.

### Optimal

`x` par 1 se sabse bade `w` tak binary search karo. Ek `x` ke liye trucks ko bina ruke, pehle nikalne wala pehle, bharo. Agla truck plan me daalo. Clock uske nikalne ke time se aage jaaye to max-heap se sabse zyada chakkar wala truck hata do. Trucks ki ginti is prefix ke liye best rehti hai, aur clock jitna chhota ho sakta hai utna hota hai, jo baad wale trucks ki madad karta hai. Heap me kam se kam `k` hon to check haan hai.

## Code likho

Input padho, `smallestBasket` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:porter-fills-trucks-before-dep-run]]

Time complexity O(n log n log W) hai aur extra space O(n) hai.

Aam galti: sabse lambe truck ke bajaye wo truck chhodna jo fit nahi hua.

**Time kam pade to wo kaam chhodo jo sabse zyada time bachaye.**
