## Samasya

**Har ride ke liye uske driver ka sabse naya naap dhoondo jo tab tak pahunch chuka tha, agar wo abhi taaza hai.**

```text
Input          Output
1              0.00 3.00 6.00 6.00 0.00
3 5 30 0.00    -1 5 15 30 -1
7 10 5 3.00
7 20 25 8.00
7 30 2 6.00
7 14
7 15
7 45
7 60
7 61
```

45 par minute 20 ka naap der se aata hai, par minute 30 wala pehle se hai, isliye 6.00 rehta hai. 61 par wo 31 minute purana hai aur fallback lagta hai.

## Samasya samjho

- `measured + delay` tay karta hai ki record use ho sakta hai ya nahi, `measured` tay karta hai ki kaunsa sabse achha hai.
- Umar naapne se gini jaati hai, pahunchne se nahi.
- Umar `-1` fallback ka nishaan hai, tab bhi jab fallback kisi asli value ke barabar ho.

> **Note:** Jo model aise numbers par train ho jo uske paas ho hi nahi sakte the, wo test mein shaandaar aur sadak par fail hota hai. Ye galti baad mein mushkil se dikhti hai, isliye join sahi hona chahiye.

## Hal tak pahuncho

### Example 1: driver ki rating

Records (measured, usable, value): (5, 6, 1), (9, 20, 2), (12, 13, 3). Usable kram mein: minute 6 value 1, minute 13 value 3, minute 20 value 2. Ab tak ka sabse achha 1, 3, 3. 14 ki ride 3 leti hai aur 25 ki ride bhi 3 hi leti hai.

**Kyun ye example?** Aakhri pahuncha record sabse naya naap nahi hai, aur simple joins yahin galat hote hain.

### Brute force

Har ride ke liye saare records dekho. Limits par ye 225 million comparisons hain.

### Optimal

Records ko measured, usable aur input ki jagah se rank do. Unhe driver aur usable minute se sort karo aur har driver ke andar ab tak ki sabse badi rank saath le chalo. Ride ke driver aur minute par binary search aakhri usable record deta hai, aur wahan sabse achha taiyaar hai. Agar sabse naya hi bahut purana hai to baaki sab aur purane hain, isliye ek check kaafi hai.

## Code likho

Input padho, `known_then` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((n + m) log(n)) hai aur extra space O(n + m) hai.

Aam galti: Jo record aakhri mein pahuncha usi ko le lena.

**Pahunchna darwaza kholta hai, naapne ka time vijeta chunta hai.**
