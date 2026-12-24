## Samasya

**Airport 1 se har airport tak sabse sasta safar nikaalo, jahan plane badlo wahan fee do.**

```text
Input       Output
5 4         0 4 9 14 -1
7 3 2 9 1
1 2 4
2 3 2
1 3 10
3 4 3
```

Airport 2 ka kharcha 4 hai. Airport 3 airport 2 se hokar 4 + 3 + 2 = 9 me. Airport 4 9 + 2 + 3 = 14 me. Airport 5 me koi flight nahi aati.

## Samasya samjho

- Fee plane badalne ki hai, isliye sirf safar ke beech me lagti hai.
- Flights one-way hain.
- Kharcha 32-bit se bada ho sakta hai, isliye 64 bits lo.

> **Note:** Wahi airport ek safar me free aur doosre me mehenga ho sakta hai: aakhri ho to free, beech me ho to fee.

## Hal tak pahuncho

### Example 1: ek chhoti chain aur lalach wali direct flight

Fees 0, 8, 0 lo aur flights 1 se 2 tak 2, 2 se 3 tak 2, aur 1 se 3 tak 11. Airport 2 ka kharcha 2 hai. 2 se aage jaane me uski fee judti hai: 2 + 8 + 2 = 12. Airport 3 ke liye direct 11 jeetta hai.

**Kyun ye example?** Isse dikhta hai ki airport 2 tak pahunchna sasta hai par usse paar jaana mehenga.

### Brute force

Saari flights scan karke jawab behtar karte raho jab tak kuch na badle. Ulti order me likhi lambi chain me 30000 flights ke karib 30000 scans lagte hain, bahut slow.

### Optimal

Fee airport se nikalte waqt lagao: `u` se flight ka kharcha `p + f[u]`, aur airport 1 se sirf `p`. Ye kharche negative nahi, isliye Dijkstra chalta hai. Min-heap se sabse kam waiting kharche wala airport lo, use pakka karo aur uski flights push karo. Jo airport kabhi nahi nikalta uska jawab -1.

## Code likho

Input padho, `cheapestFares` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:airline-tickets-with-layover-f-run]]

Time complexity O((n + m) log m) hai aur extra space O(n + m) hai.

Aam galti: pahunchne wale airport ki fee jodna. Tab aakhri airport ki fee bhi lag jaati hai, jabki wahan plane badalna hi nahi.

**Node ka kharcha sirf paar karne par lage, to use bahar jaane wale edges par rakho.**
