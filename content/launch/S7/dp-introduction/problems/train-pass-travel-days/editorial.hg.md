## Samasya

**Saare safar din cover karne wale pass ka sabse kam paisa batao.**

```text
Input          Output
6 3 10 25      16
1 2 4 6 9 40
```

Pehle chaar din 10 ke ek weekly pass me aate hain, aur din 9 aur 40 ke 3-3 wale single pass lagte hain, to 16.

## Samasya samjho

- Din d se 7-din ka pass din d + 6 par khatam hota hai.
- Bina safar wale dinon ko cover karne ki zaroorat nahi.
- Lamba pass thoda bekaar jaye tab bhi khareed sakte ho.

> **Note:** Din ke number 10^9 tak jaate hain, isliye table safar dinon par hai, calendar par nahi.

## Hal tak pahuncho

### Example 1: din 1, 3 aur 5

Prices 4, 9 aur 30 lo. Din 1 ka 4. Din 3 ka min(8, 9, 30) = 8. Din 5 ka min(12, 9, 30) = 9, ek weekly pass se.

**Kyun ye example?** Baad ka din aane par pehle dinon ki best choice badal jaati hai.

### Brute force

Pehle bina cover din se teeno pass try karo aur baaki phir se solve karo. Wahi baaki bahut baar solve hota hai, to time exponential badhta hai.

### Optimal

Aakhri safar din kisi pass se cover hota hai. Maano wo pass isi din khatam hota hai. Wo `day - L` ke baad ke saare safar din cover karta hai, to uska price unse pehle wale dinon ke jawab me jodo. Teeno me best lo. Pehla cover hua din sirf aage badhta hai, isliye do pointers use dhoondh lete hain.

## Code likho

Input padho, `cheapestPasses` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:train-pass-travel-days-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: 7-din ke pass se din d + 7 bhi cover karna.

**Aakhri pass tay karo, aur baaki ek chhota prefix hai.**
