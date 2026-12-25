## Samasya

**1 se n tak ki sabse tez trip nikalo jo p se parcel uthaye aur ek path lagatar do baar use na kare.**

```text
Input    Output
4 4 3    25
1 2 2
2 3 3
2 4 4
3 4 20
```

Village 3 pahunch kar khachchar path 2-3 se wapas nahi ja sakta, isliye path 3-4 se aage jata hai aur 25 minute lete hain.

## Samasya samjho

- Niyam paths ke baare me hai, villages ke nahi: twin path se wapas ja sakte hain.
- Trip ek village par kai baar aa sakti hai, parcel se pehle aur baad me.
- Saare villages jude hon tab bhi jawab `-1` ho sakta hai.

> **Note:** Normal shortest walk kabhi palatti nahi, par is walk ko p jaana hai, isliye palatna matter karta hai.

## Hal tak pahuncho

### Example 1: mandir ke peeche ek loop

Paths 1-2, 2-3, 3-4, 4-2 aur 2-5 ko 1 minute ka lo, p = 3 aur n = 5. 1, 2, 3 jao aur parcel lo. Khachchar usi path se 2 par nahi laut sakta, to 3, 4, 2, 5 jata hai. Trip 1-2-3-4-2-5 hai, 5 minute.

**Kyun ye example?** Isse dikhta hai ki village 2 do baar aata hai, aur loop sirf khachchar ko ghumane ke liye use hota hai.

### Brute force

Har arrival path ko state ka hissa banao. Tab 14000 paths wala village 14000 baar expand hota hai, har baar saare 14000 paths dekhte hue.

### Optimal

State hai (village, parcel flag). Uska pehla arrival path `a` se lo: `a` chhod kar har path try karo. Ab is state se sirf path `a` baaki hai. `a` ke alawa kisi path se aane wala agla arrival use kar sakta hai, aur uske baad yahan kuch naya nahi ho sakta, kyunki har path ko uska sabse jaldi start mil chuka. To har state ko alag arrival paths se do baar lene do, aur doosri baar sirf ek path relax karo. Phir normal heap search kaafi hai.

## Code likho

Input padho, `quickestTrip` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:porter-mule-never-turns-straig-run]]

Time complexity O((n + m) log m) hai aur extra space O(n + m) hai.

Aam galti: har village par sirf ek arrival rakhna, ya pichhle path ki jagah pichhla village mana karna.

**Jab aane ke tareeke se sirf ek choice band hoti hai, to alag choices wale best do arrivals kaafi hain.**
