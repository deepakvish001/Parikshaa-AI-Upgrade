## Samasya

**Jab har doosri ride sasti ho, to stop 1 se stop `n` tak ka sabse sasta trip batao.**

```text
Input    Output
4 4 8    7
1 2 3
2 4 20
1 3 6
3 4 9
```

Trip 1 → 3 → 4 me 6 aur phir 9 - 8 = 1 lagta hai, to 7.

## Samasya samjho

- Offer is par depend karta hai ki tum kitni rides le chuke ho, kaunsi ride hai is par nahi.
- Sasta kiraaya 0 se neeche nahi jaata.
- Rides dobara lena allowed hai.

> **Note:** Total 10^13 ke aas-paas ja sakta hai, to 64 bit lo.

## Hal tak pahuncho

### Example 1: ek stop tak do tareeke

Rides 1-2 ki 1, 2-3 ki 60 aur `D` = 50 lo. 1, 2, 3 jaane me 1 aur phir 60 - 50 = 10, yaani 11. 1, 2, 1, 2, 3 me 1, phir 0, phir 1, phir 10, yaani 12. Yahan chhota raasta jeet-ta hai, par har baar aakhri ride ki price parity ne tay ki.

**Kyun ye example?** Isse dikhta hai ki wahi ride 60 ya 10 ki padti hai, is par ki kab li.

### Brute force

Har stop aur parity ki best price rakho aur saari rides baar-baar lagao jab tak kuch na sudhre. Isme `n` rounds `m` rides ke lag sakte hain, karodon steps.

### Optimal

Agli ride ki price sirf ek baat par depend karti hai: ab tak rides odd li hain ya even. To har stop ko do states me baanto, `(stop, even)` aur `(stop, odd)`. Even state se ride `f` ki padti hai aur odd state me le jaati hai; odd state se `max(0, f - D)` ki aur even state me. Saari prices kam se kam 0 hain, to in `2n` states par Dijkstra chalta hai. Stop `n` pehli baar kisi bhi state me queue se nikle, wahi jawab hai.

## Code likho

Input padho, `cheapestTrip` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:every-second-ride-cheaper-run]]

Time complexity O((n + m) log m) hai aur extra space O(n + m) hai.

Aam galti: har stop ki sirf ek best price rakhna, jisse thoda mehnga par agli ride sasti karne wala raasta kho jaata hai.

**Jab price itihaas par depend kare, to itihaas ka bas wahi hissa state me daalo.**
