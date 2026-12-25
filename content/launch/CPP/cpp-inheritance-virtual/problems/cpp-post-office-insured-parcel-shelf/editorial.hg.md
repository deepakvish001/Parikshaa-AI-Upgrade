## Samasya

**Parent pointer se delete karne par do judi hui classes sahi safai kaise karein?**

```text
Input    Output
3        open 1 cover 0
1 7      open 2 cover 50
2 9 50   close 7
3 1      open 1 cover 50
         release 9 50
         close 9
         open 0 cover 0
```

Simple parcel ek line ke saath jaata hai. Insured wala ant tak shelf par hai, isliye aakhri safai uski do lines print karti hai.

## Samasya samjho

- Har parcel `Parcel*` mein rakha aur delete hota hai.
- `openParcels` dono tarah ke parcel ko ek ek baar ginta hai.
- `coverTotal` mein sirf abhi maujood insured parcels ki value hai.

> **Note:** virtual destructor ke bina child ko parent pointer se delete karna undefined behaviour hai.

## Hal tak pahuncho

### Example 1: ek insured parcel jaata hai

`Insured(5, 40)` shelf par rakho: parent ka constructor 1 ginta hai, phir child cover mein 40 jodta hai. Ab use `Parcel*` se `delete` karo. Pehle child ka destructor chalta hai, 40 wapas leta hai aur `release 5 40` print karta hai. Phir parent ka destructor 1 wapas leta hai aur `close 5` print karta hai.

**Kyun ye example?** pointer parcel ka tha, phir bhi insurance release hua.

### Brute force

Har parcel ki kism ka flag rakho aur har `delete` se pehle haath se safai karo. Koi ek jagah bhoolna aasaan hai, aur aksar wo aakhri safai wala loop hota hai.

### Optimal

Parent ka destructor `virtual` declare karo. Tab `delete` asli object ko dekhta hai aur uske destructor se shuru karta hai. Wo khatam hone par parent ka destructor apne aap chalta hai. Isliye child sirf cover lautata hai aur apni line print karta hai, aur parent sirf count lautata hai aur `close` print karta hai. Koi doosre ka kaam dobara nahi karta, aur `protected` se child id padh leta hai.

## Code likho

Ek `Parcel` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * q) hai aur extra space O(q) hai.

Aam galti: dono constructors mein parcel ginna, ya dono destructors mein `close` print karna. Parent wala hissa har child ke liye pehle hi chalta hai.

**Destructor virtual banao, aur har class sirf apna kaam wapas kare.**
