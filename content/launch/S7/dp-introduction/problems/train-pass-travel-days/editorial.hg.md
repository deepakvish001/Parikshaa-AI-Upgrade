## Samasya

**Saare safar din cover karne wale pass ka sabse kam paisa batao.**

```text
Input           Output
6 3             17
1 4
5 9
14 22
1 2 4 5 12 30
```

Din 1 se 5 ek 5-din wale 9 ke pass me aate hain, aur din 12 aur 30 ke 4-4 wale 1-din pass lagte hain, to 17.

## Samasya samjho

- Din d se L length ka pass din d + L - 1 par khatam hota hai.
- Bina safar wale dinon ko cover karne ki zaroorat nahi.
- Lamba pass thoda bekaar jaye tab bhi khareed sakte ho.

> **Note:** Din ke number 10^9 tak jaate hain, isliye table safar dinon par hai, calendar par nahi.

## Hal tak pahuncho

### Example 1: din 1, 3 aur 5, aur pass: 2 din ka 4 me, 5 din ka 7 me

Din 1 ka 4. Din 3 par 2-din ka pass sirf din 3 cover karta hai, to 8, jabki 5-din ka pass din 1 aur 3 ko 7 me cover karta hai, to cost 7. Din 5 par 2-din se 7 + 4 = 11, aur 5-din ka pass teeno ko 7 me cover karta hai.

**Kyun ye example?** Baad ka din aane par pehle dinon ki best choice badal jaati hai.

### Brute force

Pehle bina cover din se har tarah ka pass try karo aur baaki phir se solve karo. Wahi baaki bahut baar solve hota hai, to time exponential badhta hai.

### Optimal

Aakhri safar din kisi pass se cover hota hai. Maano wo pass isi din khatam hota hai. Wo `day - L` ke baad ke saare safar din cover karta hai, to uska price unse pehle wale dinon ke jawab me jodo. Saari kismon me best lo. Har kism ka pehla cover hua din sirf aage badhta hai, isliye har kism ka ek pointer use dhoondh leta hai.

## Code likho

Input padho, `cheapestPasses` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:train-pass-travel-days-run]]

Time complexity O(nk) hai aur extra space O(n + k) hai.

Aam galti: L length ke pass se din d + L bhi cover karna.

**Aakhri pass tay karo, aur baaki ek chhota prefix hai.**
