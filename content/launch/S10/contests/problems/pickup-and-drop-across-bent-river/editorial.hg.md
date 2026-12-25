## Samasya

**Un orders ko gino jinke do points tedhi nadi ke ulte kinaaron par hain.**

```text
Input      Output
3          1
0 0
4 4
8 0
3
2 5 2 -1
6 0 4 1
1 1 7 1
```

Pehla order nadi ke upar se shuru hota hai aur neeche khatam, to drone chahiye. Doosra south me hi rehta hai. Teesre ke dono points paani ki line par hain.

## Samasya samjho

- Nadi sirf east ki taraf badhti hai, to har `x` par nadi ki theek ek height hai.
- Point north me, south me ya nadi par hota hai. Sirf north aur south ki jodi ginti hai.
- Bend par pada point do tukdon ka hota hai, aur dono se same jawab aata hai.

> **Note:** Coordinates das lakh tak hain, to cross value karib 8 · 10^12 tak jaati hai. 64 bits chahiye, par value exact rehti hai.

## Hal tak pahuncho

### Example 1: ek dhalaan wala tukda

(0, 0) se (6, 3) tak ka tukda aur point (4, 3) lo. Disha (6, 3) hai aur point tak ka vector (4, 3). Cross value 6·3 − 3·4 = 6 hai. Positive hai, to point north me hai. Point (4, 2) par value 0 aati hai, to wo jetty hai.

**Kyun ye example?** Kahin bhi division nahi chahiye, jabki doosri slopes me x = 4 par nadi ki height fraction hoti.

### Brute force

Har point ke liye tukde ek-ek karke dekho. 30000 points aur 20000 tukdon me ye karodon steps hain.

### Optimal

Wo aakhri river point binary search karo jiska `x` point ke `x` se bada nahi (bilkul aakhri point kabhi nahi). Tukde aur point tak ke vector ka cross product lo. Dono signs ka product negative ho to order gino.

## Code likho

Input padho, `droneOrders` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:pickup-and-drop-across-bent-ri-run]]

Time complexity O(k + n log k) hai aur extra space O(k + n) hai.

Aam galti: nadi ki height floating numbers me nikaalna aur phir equality check karna. Nadi par pada point thoda hata hua dikh sakta hai.

**Side jaanni ho to multiply karo, divide nahi.**
