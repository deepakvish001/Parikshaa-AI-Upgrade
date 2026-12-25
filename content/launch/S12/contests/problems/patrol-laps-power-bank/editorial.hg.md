## Samasya

**Capped badlaavon ke k laps ke baad charge batao.**

```text
Input        Output
4 10 2 100   4
8 -3 4 -6
```

Pehle sample me 2 se shuru lap 4 par khatam hota hai, aur 4 se shuru lap phir 4 par, to 100 laps bhi 4 par.

## Samasya samjho

- Charge har stretch ke baad kata jaata hai, sirf lap ke baad nahi.
- Loop hamesha usi order me chala jaata hai.
- k das lakh guna das lakh tak ho sakta hai, to laps ek-ek karke nahi chale ja sakte.

> **Note:** Do charges jis order me lap shuru karte hain wo order kabhi ulta nahi hota, aur unka gap kabhi badhta nahi.

## Hal tak pahuncho

### Example 1: positive sum, neechi ceiling

c = 10 aur stretches 9 aur -4 lo. Bhara shuru hua lap 10, 6 jaata hai, to koi lap 6 se upar khatam nahi hota. 0 se lap 9, 5 jaata hai, aur agla 10, 6. Charge 6 par tika rehta hai, 10 tak kabhi nahi.

**Kyun ye example?** Isse dikhta hai ki asli ceiling capacity nahi hai.

### Brute force

Saare laps chalo. k 10^12 tak hai to ye kabhi khatam nahi hota, aur charge rukne ka intezaar bhi ek billion laps le sakta hai.

### Optimal

Ek lap s jodta hai, jo saare badlaavon ka sum hai, aur f(0) se f(c) ki range me simit hai, yaani khaali aur bhare shuru hue laps ke result. Pehla lap e se chalo. s positive ho to uske baad charge har lap s chadhta hai f(c) tak; negative ho to f(0) tak girta hai. To jawab pehla result plus (k-1)s hai, usi range me rakha hua.

## Code likho

Input padho, `chargeAfterLaps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:patrol-laps-power-bank-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sum ko k baar jodkar ek baar cap karna, ya (k-1)s ko overflow hone dena. Pehle k-1 ko c divided by s ke size se compare karo.

**Capped additions ki chain khud ek capped addition hai.**
