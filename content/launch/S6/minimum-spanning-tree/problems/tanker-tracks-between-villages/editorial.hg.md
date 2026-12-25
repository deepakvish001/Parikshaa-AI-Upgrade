## Samasya

**Saare points ko sabse saste raaston se jodo, jahan raaste ka kharcha dono gaps me se bada wala hai.**

```text
Input   Output
4       11
0 0
3 1
3 5
7 2
```

Gaon 1 se sabse sasta raasta gaon 2 tak hai (kharcha 3). Group {1, 2} se gaon 3 aur 4, gaon 2 ke through, har ek 4 door hain. Total 3 + 4 + 4 = 11.

## Samasya samjho

- Sadkon ki koi list nahi hai: koi bhi do gaon jud sakte hain.
- Kharcha dono gaps ka maximum hai, unka jod nahi.
- Ek gaon ho to jawab `0` hai.

> **Note:** 1500 gaon ke liye karib 1.1 million pairs hote hain.

## Hal tak pahuncho

### Example 1: kone ki shape me teen gaon

Points (0, 0), (6, 2) aur (7, 9) lo. Pairs ke kharche 6, 9 aur 7 hain. Pehle gaon se shuru karo aur 6 wala raasta lo. Ab teesra gaon pehle se 9 aur doosre se 7 door hai, to 7 lo. Total 13.

**Kyun ye example?** Doosra gaon judne ke baad teesre ki best keemat ghatti hai, aur yahi is method ki jaan hai.

### Brute force

Har pair ki list banao, kharche se sort karo aur groups jodo. Sahi hai par das lakh se zyada raaste memory me rakhne padte hain.

### Optimal

Jude group se bahar jaane wala sabse sasta raasta hamesha liya ja sakta hai. Isliye `best[i]` rakho: group se gaon `i` tak sabse sasta raasta. Bahar walon me sabse chhota chuno, wo gaon jodo, aur sirf uske point se baakiyon ki value kam karo. `n` rounds, har ek O(n), kul O(n²) aur memory sirf O(n). Yahan heap se fayda nahi, kyunki har gaon har gaon ka padosi hai.

## Code likho

Input padho, `trackCost` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tanker-tracks-between-villages-run]]

Time complexity O(n²) hai aur extra space O(n) hai.

Aam galti: gaps ka jod lena, jo tabhi sahi hai jab tractor tirchha na chal sake.

**Complete graph par saari edges sort karne se saada array behtar hai.**
