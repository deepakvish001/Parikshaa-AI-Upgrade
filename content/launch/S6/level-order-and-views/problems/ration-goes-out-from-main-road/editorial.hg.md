## Samasya

**Gharon ko column-dar-column likho, main road se bahar ki taraf, west pehle.**

```text
Input       Output
5           1 5 2 3 4
1 2 3 4 5
```

Ghar 1 aur 5 main road par hain. Ghar 2 ek kadam west, ghar 3 ek kadam east aur ghar 4 do kadam west hai.

## Samasya samjho

- Left ek kadam west, right ek kadam east le jaata hai.
- Column north se south padha jaata hai.
- Columns doori se padhe jaate hain, west pehle.

> **Note:** Sirf columns ka kram anokha hai. Column ke andar kram row-dar-row walk wala hi hai.

## Hal tak pahuncho

### Example 1: chhoti west side aur lambi east side

`3 1 4 -1 2 -1 5` lo. Ghar 3 position 0 par, 1 -1 par, 4 1 par. 2, 1 ka right hai, to 0 par. 5, 4 ka right hai, 2 par. Kram: 3 2, phir 1, phir 4, phir 5.

**Kyun ye example?** Isme -2 par koi column nahi, to gayab column ko chhodna padta hai.

### Brute force

Har ghar ko doori, side, row aur row me jagah ki key do aur sabko sort karo. Sahi aur aasaan hai.

### Optimal

Pehle ghar se row-dar-row chalo aur column number saath rakho. Har ghar ko uske column ki list me jodo, jisse north se south aur left se right kram bana rehta hai. Phir columns 0, -1, 1, -2, 2 aise dekho. Column numbers ko doori aur phir value se sort karne par yahi kram milta hai.

## Code likho

Input padho, `rationOrder` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ration-goes-out-from-main-road-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: sabse west se sabse east tak print karna, jo aam vertical order hai par yahan poocha nahi gaya.

**Pehle group karo, phir groups ka kram tay karo.**
