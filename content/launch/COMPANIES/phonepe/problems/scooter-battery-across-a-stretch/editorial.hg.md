## Samasya

**Road badlavon ke baad tukde l se r tak ki ride ke ant ka battery level nikaalo.**

```text
Input       Output
4 4 10      8
5 -8 9 -2   9
2 1 4 7     0
2 2 3 3
1 3 -2
2 1 4 7
```

Pehli ride baari-baari chadhti aur charge hoti hai, aur cap jo nahi samaata use phenk deta hai. Phir tukde 2 ka badlav aakhri ride ko badal deta hai.

## Samasya samjho

- Level har tukde ke baad 0 aur cap ke beech rakha jaata hai.
- Tukdon ka kram maayne rakhta hai.
- Update ek tukde ko baad ki sabhi rides ke liye badalta hai.

> **Note:** Poore hisse ka seedha sum galat hai, kyunki 0 ya cap par hua nuksaan wapas nahi milta.

## Hal tak pahuncho

### Example 1: do tukde

cap 6, tukde 4 aur -5, shuruaat 3 lo. Pehle tukde ke baad level 6 hai, 7 nahi. Doosre ke baad 1 hai. Sum 2 batata.

**Kyun ye example?** Upar ek hi nuksaan jawab badal deta hai, to clamping structure ka hissa honi chahiye.

### Brute force

Ride ke har tukde par chalo. 25000 rides aur 25000 tukdon me ye 600 million se zyada steps hain.

### Optimal

Ek tukda level x ko min(high, max(low, x + add)) par bhejta hai. f ke baad g ho to add dono adds ka jod hai, aur low aur high, f ke low aur high par g lagane se milte hain. To tukdon ki har range teen numbers hai. Segment tree inhe rakhta hai: update ek path dobara banata hai, aur ride O(log n) nodes ikatthe karke left se right lagati hai.

## Code likho

Input padho, `batteryLevels` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:scooter-battery-across-a-stret-run]]

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: nodes ko galat kram me jodna. Clamped steps ko kisi bhi taraf se jodna ek jaisa nahi hota.

**Agar ek-ek step jud kar chhoti shakal banate hain, to segment tree unki poori ranges rakh sakta hai.**
