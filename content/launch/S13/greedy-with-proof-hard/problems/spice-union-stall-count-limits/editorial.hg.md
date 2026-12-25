## Samasya

**Chuno ki kaun se offices stall bhejein taaki har rule maana jaaye aur kul gain sabse bada ho.**

```text
Input            Output
6 2              12
1 1 2 2 3
-2 5 -4 3 8 -1
2 0 2
3 1 2
```

Office 2, 5 aur 8 rakhta hai aur 3 chhodta hai. Office 3 ko ek stall bhejna hi hai aur wo 1 ka nuksaan leta hai. Free gains -2 aur -4 ghar par rehte hain. Total 12 hai.

## Samasya samjho

- Rule office khud aur uske neeche sab kuch ginta hai.
- Gain negative ho sakta hai, aur neeche ki limit aisa stall zabardasti bhijwa sakti hai.
- Rules na hon to saare positive gains bheje jaate hain.

> **Note:** `f(k)` area ka sabse achha gain hai jab theek `k` stalls bheje jaayein. Jawab ko sirf `f` ka aakar chahiye.

## Hal tak pahuncho

### Example 1: upar ek limit aur neeche ek pakka stall

Office 2 ke bachche 3 aur 4 hain, gains 9, -3 aur 1. Office 3 ko apna stall bhejna hi hai, to -3 pakka hai. Agar office 2 kul ek hi stall bhej sakta hai, to wo jagah bhar chuki hai. To 9 aur 1 dono mit jaate hain, aur area -3 laata hai.

**Kyun ye example?** Limit pakke stalls ko bhi ginti hai, sirf free walon ko nahi.

### Brute force

Har office ke liye `f(k)` ki table kul karib n² steps leti hai, 60000 offices par 3.6 billion.

### Optimal

`f` concave hai: har agla stall pichhle se zyada nahi laata. Do areas jodna unke kadam sorted kram me jodna hai, to `f` concave rehta hai. Upar ki limit `f` ka ant kaat-ti hai: sabse chhote free gains mitao. Neeche ki limit uski shuruaat kaat-ti hai: sabse bade free gains pakke ho jaate hain aur ek fixed sum me judte hain. Dono kaat aakar bachate hain, to wo aakhri hain. Har pool ko do heaps me rakho, har sire ke liye ek, aur ja chuke offices par nishaan lagao. Bachchon ke heaps parent me jodo. Agar `lo` sabse zyada mumkin ginti se upar ya `hi` sabse kam se neeche ho, to koi plan nahi.

## Code likho

Input padho, `bestStalls` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:spice-union-stall-count-limits-run]]

Time complexity O(n log^2 n) with small-to-large heaps, O(n log n) with mergeable heaps hai aur extra space O(n) hai.

Aam galti: pehle sabse achhe stalls bhejna aur neeche ki limits baad me theek karna.

**Agar function har kadam par concave rehta hai, to uski kaat kabhi wapas nahi leni padti.**
