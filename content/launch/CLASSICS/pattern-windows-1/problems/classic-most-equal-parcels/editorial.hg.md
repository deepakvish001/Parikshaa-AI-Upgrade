## Samasya

**Parcels ka sabse bada group dhoondo jise zyada se zyada `k` stamps se ek wazan par la sako.**

```text
Input        Output
5 5          3
1 8 9 10 3
```

8, 9 aur 10 grams wale parcels ko 10 tak pahunchne ke liye 2, 1 aur 0 stamps chahiye. Ye 3 stamps hain, 5 ke andar. Chauthe parcel ko bahut zyada chahiye.

## Samasya samjho

- Ek stamp ek parcel me 1 gram jodta hai.
- Wazan sirf badh sakta hai, ghat nahi sakta.
- Jawab parcels ki ginti hai, koi wazan nahi.

> **Note:** Best plan me common wazan group ke sabse bhaari parcel ka wazan hota hai. Usse upar jaana sirf stamps barbaad karta hai.

## Hal tak pahuncho

### Example 1: halka target bhaari se behtar

Wazan 2, 3, 3 aur 20 lo aur 2 stamps. 20 tak uthao to sirf ek parcel milta hai. 3 tak uthao to 2 wale par ek stamp lagta hai aur 3 grams ke teen parcels ban jaate hain.

**Kyun ye example?** Isse dikhta hai ki target sabse bhaari parcel hona zaroori nahi.

### Brute force

Sort karo, har parcel ko target maano aur jab tak stamps hain, halke parcels ki taraf chalo. 100000 parcels aur bahut stamps par ye karib 5 billion steps hain, bahut slow.

### Optimal

Sort ke baad kisi target tak uthane me sabse saste parcels uske theek neeche wale padosi hote hain. Isliye group ek window hai. Right end ek kadam badhao, uska wazan sum me jodo, aur kharcha `w[r] * size - sum` nikaalo. Jab tak kharcha `k` se zyada ho, left wala parcel hatao. Left end kabhi peeche nahi jaata, to sort ke baad poora chalna linear hai.

## Code likho

Input padho, `mostEqual` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-most-equal-parcels-run]]

Time complexity O(n log n) hai aur extra space O(1) beyond the sorted array hai.

Aam galti: 32-bit numbers lena. Sum aur kharcha karib 100 billion tak ja sakte hain.

**Jab sirf badhana allowed ho, to sort karo aur aisi window rakho jiska kharcha O(1) me update ho.**
