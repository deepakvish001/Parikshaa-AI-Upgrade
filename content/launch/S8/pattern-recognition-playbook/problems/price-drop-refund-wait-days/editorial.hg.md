## Samasya

**Har din ke liye batao ki daam pehli baar kam se kam `c` kitne din baad girta hai.**

```text
Input             Output
5 20              1 0 1 0 0
100 80 95 75 90
```

Din 1 ne 100 diya aur din 2 ka daam 80 hai, theek 20 ki girawat. Din 2 ne 80 diya, use 60 chahiye jo kabhi nahi aata. Din 3 ne 95 diya aur din 4 ka daam 75 hai.

## Samasya samjho

- Baad wala daam `price[i] - c` ya kam hona chahiye.
- Sirf pehla aisa din ginte hain.
- Jawab dinon ki ginti hai, daam nahi.

> **Note:** `c = 0` ho to ye agla aisa daam hai jo zyada nahi. Tay size ki girawat badal deti hai ki pehle kaunsa kharidaar nipta.

## Hal tak pahuncho

### Example 1: do kharidaaron ke beech ek sasta din

Daam 60, 30, 40, 35 aur `c = 10` lo. Din 1 judta hai. Din 2, daam 30, din 1 ko nipta kar judta hai. Din 3, daam 40, kisi ko nahi niptata aur judta hai. Din 4, daam 35, ko 45 ya zyada dene wala chahiye, aur intezaar walon me kisi ne itna nahi diya. Jawab 1 0 0 0 hai.

**Kyun ye example?** Isse dikhta hai ki niptne wale hamesha sabse zyada dene wale hote hain, sabse aakhri aane wale nahi.

### Brute force

Har din se aage dekho jab tak daam kaafi kam na ho. Badhte daam me kuch nahi milta, to karib 5 billion checks lagte hain.

### Optimal

Daam `p` theek un intezaar walon ko niptata hai jinhone kam se kam `p + c` diya. Ye sabse bade diye hue daam hain. To intezaar walon ko max-heap me rakho. Har din, jab tak top ne kam se kam `p + c` diya ho, pop karke intezaar likho. Phir aaj ko push karo. Har din ek baar push aur zyada se zyada ek baar pop hota hai.

## Code likho

Input padho, `refundWait` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:price-drop-refund-wait-days-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: agle chhote daam wale sawaal ki tarah sada stack lagana. `c > 0` par baad ka sasta kharidaar pehle ke mehnge ko chhupa deta hai.

**Agar agla daam pehle sabse badi intezaar wali values niptata hai, to pending list ek heap hai.**
