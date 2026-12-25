## Samasya

**l se r ki har walk me wo coins gino jo walk me apne se pehle ke sab coins se mehenge hain.**

```text
Input              Output
8 5                4
5 3 8 9 2 8 1 10   2
2 1 8              4
2 3 6              2
1 6 12
2 1 8
2 4 8
```

Tray 1 se values 5, 3, 8, 9, 2, 8, 1, 10 hain. Naye records 5, 8, 9 aur 10 hain, to 4 stops hain.

## Samasya samjho

- Walk shuru me kuch nahi dekha hota, to tray `l` stop hai.
- Barabar value stop nahi hai.
- Badlaav baad ki saari walks ke liye rehta hai.

> **Note:** Line ke do hisson ke stops seedhe nahi judte, kyunki pehla hissa doosre ke chhote coins chhupa deta hai.

## Hal tak pahuncho

### Example 1: ek block jisme badi value ke saath ghuste hain

Ek block me 4, 2, 6, 9 hain. Uske apne start se stops 4, 6, 9 hain. Ab 5 dekh kar usme ghuso. Stops sirf 6 aur 9 hain, jo theek 5 se badi stored values hain.

**Kyun ye example?** Isse dikhta hai ki stored chain har aane wali value ka jawab deti hai.

### Brute force

Tray-tray chalo. Ek walk n steps tak ki hai, to saari walks lagbhag ek billion.

### Optimal

Line ko lagbhag √n trays ke blocks me kaato aur har block ke records ki badhti chain rakho. Block ka coin M dekh chuki guide ko tabhi rokta hai jab wo M se aur block ke pehle ke sab coins se bada ho, to block ka jawab chain ki M se badi values ki ginti hai, jo binary search se milti hai. Naya best chain ki aakhri value hai, agar badi ho. Dono sire ke adhoore blocks tray-tray scan karo. Badlaav ek chain √n steps me dobara banata hai. Ek walk lagbhag √n · log n ki hai.

## Code likho

Input padho, `countStops` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:richer-coin-stops-on-tour-run]]

Time complexity O(q · (√n + √n · log n)) hai aur extra space O(n) hai.

Aam galti: jab bhi block ka sabse bada coin ab tak ke best se bada ho, poori chain jod dena.

**Block me wo cheez rakho jo kisi bhi aane wali value ke liye kaam kare, sirf ek value ke liye nahi.**
