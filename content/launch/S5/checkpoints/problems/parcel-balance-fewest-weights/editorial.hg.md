## Samasya

**Har parcel ke liye do palde wale taraazu par use barabar karne wale sabse kam baat nikaalo.**

```text
Input       Output
3 4         2 3 3 -1
1 3 9
4 5 13 14
```

1, 3, 9 ke saath parcel 5 ko 9 = 5 + 1 + 3 se tola jaata hai, teen baat lagte hain. 14 tak koi tareeka nahi pahunchta.

## Samasya samjho

- Right palde ka baat plus ginta hai, parcel ke saath wala minus.
- Alag rakha baat kuch nahi ginta aur use nahi hota.
- Har parcel ke waqt saare baat free hote hain.

> **Note:** Baat fix hain aur parcels badalte hain, isiliye kaam sab parcels me share ho sakta hai.

## Hal tak pahuncho

### Example 1: ek parcel jise saath me baat chahiye

Baat 2 aur 7 aur parcel 5 lo. Sirf right palde se 2, 7 ya 9 milta hai. 7 right par aur 2 parcel ke saath rakhne se 7 = 5 + 2, yaani do baat.

**Kyun ye example?** Isse pata chalta hai ki sirf jodna nahi, ghatana bhi zaroori hai.

### Brute force

Har parcel ke liye saare 3^n placements try karo. 2000 parcels aur 531441 placements me ye karib ek billion placements hain.

### Optimal

Weight index par recursion teen calls karta hai: chhodo, jodo, ghatao. Path ke end par total aur ginti record karo, chhoti ginti rakhte hue. Ye table ek baar banti hai. Phir har parcel ek lookup hai, aur total kabhi na aaya ho to -1.

## Code likho

Input padho, `fewestWeights` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:parcel-balance-fewest-weights-run]]

Time complexity O(3^n + q) hai aur extra space O(3^n) hai.

Aam galti: kisi total ke liye sabse chhoti ginti ki jagah pehli mili ginti rakhna.

**Jab queries me items same hon, to ek baar search karo aur har total ka best yaad rakho.**
