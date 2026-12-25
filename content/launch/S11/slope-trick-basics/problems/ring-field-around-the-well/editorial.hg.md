## Samasya

**Gol plots ki sabse sasti heights nikaalo jahan padosi paas rahein.**

```text
Input      Output
4          7
2 6 9 13
4 4 4 4
```

Purani heights ek ramp hain jo teen jodon par theek hai, par 13 se wapas 2 wala jod tootta hai. Sabse sasta sudhaar 7 ka hai.

## Samasya samjho

- `g_i` plot `i` aur agle plot ke antar ki limit hai; `g_n` plot `n` aur plot `1` ke liye hai.
- 0 ki limit do plots ko barabar karti hai.
- Kisi best plan me har nayi height sabse chhoti aur sabse badi purani height ke beech hoti hai.

> **Note:** Plan hamesha hota hai: sab plots ko ek height do.

## Hal tak pahuncho

### Example 1: teen plots, koi step allowed nahi

Heights 4 4 9 aur saari limits 0. Sab plots ko ek height t, kharch |t-4| + |t-4| + |t-9|. Best t = 4, kharch 5.

**Kyun ye example?** Band karne wala jod dono siron par ek hi faisla thopta hai.

### Brute force

Plot 1 ki har height try karo aur baaki ke liye saari heights ki table bharo. Das lakh heights me ye namumkin hai.

### Optimal

h_1 = t fix hote hi circle line ban jaata hai. Kharch ko corner points ke do heaps me rakho. Plot 1 fix karne ka matlab har taraf t ki n copies, jo baad me judne wali kisi bhi slope se tez deewar hai. Har step allowed antar badhata hai, to left corners g se left aur right corners g se right jaate hain, phir |x - a_i| jodo. Aakhir me t se g_n ke andar best height lekar evaluate karo. Poori problem saari heights me convex hai, to baaki par minimum t me convex hai. Binary search t aur t+1 compare karta hai.

## Code likho

Input padho, `ringCost` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ring-field-around-the-well-run]]

Time complexity O(n log n log V) hai aur extra space O(n) hai.

Aam galti: maan lena ki plot 1 purani height par rahega, ya ye bhoolna ki aakhri plot pehle ke paas bhi hona chahiye.

**Circle kholne ke liye ek value fix karke uspar search karo, par pehle convexity check karo.**
