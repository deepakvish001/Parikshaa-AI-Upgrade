## Samasya

**Baad wale cycles ke ant ke weights ka average lo, naye model ko uski apni statistics do, aur usse andaaza lagao.**

```text
Input             Output
1                 1.00000000
3 1 1             1.00000000
1 1 1 2 2         1.00000000
5 5 5 5 5 5 5 5   0.99999000
1 1 1 0 2 1 2 1   4.00000000 9.99997000
3 1 1 2 2 1 4 1
0
1
0.5
1
```

Average model training rows ko 0 aur 2 par bhejta hai, isliye mean 1 aur variance 1 milta hai, aur test row 0.5 theek mean par girti hai.

## Samasya samjho

- Step `s` padaav hai jab `s - skip`, `cycle` ka positive multiple ho.
- Statistics sirf `train` se nikalti hain.
- Gains, shifts aur aakhri layer ka average baaki weights jaisa hi hota hai.

> **Note:** Padaav ek chaudi ghaati ke aas paas hote hain. Unka beech aksar zyada samtal hota hai aur nayi data par kisi bhi ek padaav se behtar chalta hai.

## Hal tak pahuncho

### Example 1: purani statistics kyun fail hoti hain

Ek unit ka weight ek padaav par 1 hai aur agle par 3. Rows 0 aur 2 hain. Dono variances 1 aur 9 hain, average 5. Average weight 2 hai, outputs 0 aur 4 hain, aur asli variance 4 hai.

**Kyun ye example?** Pehli layer mein bhi variances ka average, average model ka variance nahi hai.

### Brute force

Har unit ko akele lo aur saade loops mein rows par sum karo. Layers ka kram wahi hai, par har product ek ek number karke hota hai.

### Optimal

Run se padaav kaato aur average lo. Saari training rows guzaaro: layer 1 par mean aur variance lo, turant unse normalise karo, aur tabhi layer 2 par jao. Dono jodiyan rakho. Test rows wahi function rakhi hui jodiyon ke saath use karti hain.

## Code likho

Input padho, `average_late_runs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(T · size + (n + m) · (d · a + a · b)) hai aur extra space O(size + (n + m) · (a + b)) hai.

Aam galti: Average weights ko aakhri step ki statistics ke saath bhej dena. Code chalta hai, aur andaaze chupchaap galat hote hain.

**Naye weights ko nayi statistics chahiye, pehli layer se aakhri tak.**
