## Samasya

**Notebooks ke bill ki teen lines print karo.**

```text
Input      Output
30 4 200   Cost: 4 x 30 = 120
           Paid: 200
           Change: 80
```

30 rupaye ki 4 notebooks 120 ki hain. Meena 200 deti hai, to use 80 wapas milte hain.

## Samasya samjho

- `p` ek notebook ka daam hai aur `q` ginti.
- `m` wo paisa hai jo wo deti hai.
- Bill me total aur change chahiye, jo tumhe nikaalne hain.

> **Note:** Pehli line me ginti `q` pehle aur daam `p` baad me aata hai, jabki input me daam pehle hai.

## Hal tak pahuncho

### Example 1: teen pencil box

Maan lo ek box 40 ka hai, wo 3 leti hai aur 150 deti hai. Total 40 * 3 = 120 aur change 150 - 120 = 30. Bill me 3 x 40 = 120, phir 150, phir 30 aata hai.

**Kyun ye example?** Daam, ginti aur change sab alag hain, to galat jagah chhapa number turant dikh jaata hai.

### Brute force

Har notebook ke liye daam ek baar jod sakte ho. Total sahi aata hai, par ek multiplication wahi kaam ek baar me kar deta hai.

### Optimal

`p` ko `q` se multiply karke `total` me rakho. Change `m - total` hai. Phir teeno lines words, colon, spaces aur signs ke saath bilkul waise print karo.

## Code likho

Input padho, `print` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:stationery-shop-three-line-bil-run]]

Time complexity O(1) hai aur extra space O(1) hai.

Aam galti: daam ko ginti se pehle print karna, ya colon ke baad space bhoolna.

**Pehle numbers nikaalo, phir format bilkul copy karo.**
