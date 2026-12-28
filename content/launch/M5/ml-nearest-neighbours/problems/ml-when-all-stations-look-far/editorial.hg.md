## Samasya

**Pehli `d` readings ke liye, har `d` par, naapo ki sabse paas ka din sabse door wale se kitna zyada paas hai, aur dinon ka ek hissa rakhne ko box kitna chauda chahiye.**

```text
Input          Output
2              7.000000 0.250000
3 1 2 0.2500   1.000000 0.500000
0.100 0.600    -1.000000 1.000000
0.400 0.300
0.800 0.600
0.000 0.000
2 1 1 1.0000
0.500
0.700
0.500
```

Ek reading par contrast 7 hai, do par sirf 1: jo din pehli reading mein bahut paas tha wo doosri mein door hai.

## Samasya samjho

- Naya din chhote `d` par bahar reh sakta hai aur bade `d` par phir gina ja sakta hai.
- Contrast pehle har naye din ka nikalta hai, average baad mein.
- Side data par bilkul nahi tiki.

> **Note:** Asli data aksar itna bura nahi hota, kyunki uski readings saath saath chalti hain aur wo columns se bahut kam dishaon mein phaila hota hai.

## Hal tak pahuncho

### Example 1: dinon ka dasvaan hissa

`f = 0.1` lo. `d = 1` par side 0.1 hai. `d = 2` par √0.1 = 0.316228. `d = 10` par 0.794328: dasvaan hissa pakadne ke liye box ko har reading ki range ka lagbhag 4/5 dhakna padta hai.

**Kyun ye example?** Isse dikhta hai ki das readings mein padosi ilaaka ab padosi ilaaka nahi raha.

### Brute force

Har `d` ke liye pehle `d` squares dobara jodo. 200 readings aur 60,000 pairs par ye 1.2 billion jod hain.

### Optimal

`d` se `d + 1` par jaane mein har pair mein ek square judta hai, isliye readings ke saath running sum mein har `d` hota hai. Purane dinon par sabse chhoti aur sabse badi value se naye din aur `d` ki table banti hai; root sirf wahin chahiye. Zero walon ko mask karo, har column ka average baaki par lo, aur jahan kuch na bache wahan `-1`. Side `f` ki power `1/d` hai.

## Code likho

Input padho, `contrast_by_readings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n m D) hai aur extra space O(n m D) hai.

Aam galti: Root chhod dena. Squared distances ka kram wahi rehta hai par ratio nahi, aur contrast ek ratio hai.

**Zyada features hamesha sabse paas wale ko aur paas nahi laate; aksar sabko barabar door kar dete hain.**
