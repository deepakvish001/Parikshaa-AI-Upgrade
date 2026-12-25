## Samasya

**Har truck event par pahunch wale saare gaon ke gatthar batao aur unhe khaali karo.**

```text
Input     Output
4 3 5     8
5 3 2 7   2
1 2 4     13
2 3 9     0
3 4 2
2 1 4
2 3 1
1 2 6
2 4 9
2 1 0
```

Pehla truck steepness 4 wali sadak use karta hai aur 5 + 3 = 8 leta hai. Doosre ki power 1 hai, wo gaon 3 me hi 2 gatthar leta hai. Gaon 2 me 6 aane ke baad teesra truck saari sadkein paar karke 13 leta hai. Aakhri ko kuch nahi milta.

## Samasya samjho

- Pahunch wale gaon sirf start aur power par depend karte hain.
- Stock time ke saath badalta hai, par sadkein nahi.
- Total 32 bits se bada ho sakta hai.

> **Note:** Jis sadak ki chadhai power ke barabar ho, wo use ho sakti hai.

## Hal tak pahuncho

### Example 1: teen gaon ki chain

Sadak 1-2 ki chadhai 2 aur 2-3 ki 8 lo, stock 4, 1, 6. Row 1, 2, 3 hai aur jod 2 aur 8 hain. Gaon 2 par power 5 wala truck run 1, 2 leta hai, yaani 5 gatthar. Phir power 8 wala truck poori row leta hai, jisme sirf 6 bache hain.

**Kyun ye example?** Doosra truck khaali ho chuke gaon ko bhi cover karta hai, to time sirf non-empty gaon par lagna chahiye.

### Brute force

Har truck ke liye map par search karo. Ye 20000 sadkon par karib 15000 search hain, bahut slow.

### Optimal

Sadkein chadhai se sort karo aur disjoint set se groups merge karo. Har group apne gaon ki chain rakhta hai, aur merge par do chain jud kar jod par chadhai likhti hain. Final row me har power par har group ek tukda hai jiske saare jod power tak hain. Uske sire range maximum table se nikaalo. Lakdi wali jagahein sorted set me rakho: truck sirf unhi par chalta hai aur unhe hata deta hai, aur har add zyada se zyada ek daalta hai, to total kaam chhota hai.

## Code likho

Input padho, `collectWood` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:snow-line-firewood-collection-run]]

Time complexity O((n + m + q) log n) plus the sorted set hai aur extra space O(n log n + m) hai.

Aam galti: har baar poora tukda chal kar khaali karna, jo har truck par phir n steps le sakta hai.

**Merge order har threshold group ko ek segment bana deta hai.**
