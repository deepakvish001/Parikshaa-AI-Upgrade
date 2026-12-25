## Samasya

**Har house ka total kaise nikalein bina un orders ko khoye jinka house nahi hai?**

```text
Input       Output
1           3
5           Ashoka 1 20
Tagore 30   Tagore 2 40
- 50        NaN 2 55
Ashoka 20
Tagore 10
- 5
```

`Tagore` ke do orders 40 ke hain aur `Ashoka` ka ek 20 ka. 50 aur 5 rupaye wale khali orders aakhri row banate hain, to saari rows milkar poore 115 deti hain.

## Samasya samjho

- Khali house bhi asli order hai, asli paise ke saath.
- Saare khali orders ek hi group banate hain, alag alag nahi.

> **Note:** missing house missing hi rehna chahiye; usme koi shabd mat likho.

## Hal tak pahuncho

### Example 1: do houses ke beech ek guest

Raman 10, khali 7 aur Ashoka 3 lo. Default mein sirf Ashoka 3 aur Raman 10 bachte hain aur 7 rupaye gayab. `dropna=False` se teesri row 7 rakhti hai aur Raman ke baad aati hai.

**Kyun ye example?** isse dikhta hai ki default setting se kitna paisa kho jaata hai.

### Brute force

Naam wale houses ke liye dictionary aur khali orders ke liye do alag counters rakho; naam order mein print karo aur counters aakhir mein. Sahi hai, par special case haath se likhna aur yaad rakhna padta hai.

### Optimal

Default mein `groupby` har wo row chhod deta hai jiski key missing hai, bina kisi warning ke. `dropna=False` dene se wo rows ek group bankar rehti hain. Sorted result mein ye group saari asli keys ke baad aata hai, yahi order maanga gaya hai. Phir `size` har group ke orders ginta hai aur `sum` rupaye jodta hai.

## Code likho

Input padho, `house_bill` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: khali jagah `NaN` jaisa shabd bharna; wo shabd baaki naamon ki tarah sort hokar Kalam aur Raman ke beech pahunch jaata hai.

**Apne groups ka total data ke total se mila kar dekho.**
