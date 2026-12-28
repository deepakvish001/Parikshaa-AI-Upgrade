## Samasya

**Batao ki log ka kaunsa run atak gaya, ya agar koi nahi atka, to depots ki kaunsi ginti siron ke beech ki line se sabse neeche hai.**

```text
Input             Output
2                 2 0.353553 0
5                 0 0.000000 8
1 2 3 4 5
100 40 25 20 20
3
2 4 8
90 50 60
```

Scale karke k = 2 (0.25, 0.25) par hai aur line se 0.353553 neeche hai, baaki har run se zyada.

## Samasya samjho

- Fault wo bill hai jo theek pehle wale se bada ho; barabar bill chalta hai.
- Horizontal axis depots ki ginti hai, list mein jagah nahi.
- Line ke upar wale run ka gap negative hai aur wo jeet nahi sakta, kyunki siron ka gap 0 hai.

> **Note:** Elbow ek mota rule hai. Aakhri runs hata do to line badal jaati hai, aur uske saath jawab bhi badal sakta hai.

## Hal tak pahuncho

### Example 1: k = 1, 2, 5 wale runs

Bills 60, 30, 0. Scale karke k = 2 ka x = 0.25 aur y = 0.5 hai, isliye 1 - 0.75 = 0.25 aur gap 0.176777 hai. Siron ka gap 0 hai, isliye k = 2.

**Kyun ye example?** Jagah ke hisaab se k = 2 ka x = 0.5 aur gap 0 hota, aur pehla run jeet jaata.

### Brute force

Division hata kar whole numbers mein har run ki tulna har doosre se karo. Zyada se zyada 50 runs mein ye jaldi ho jaata hai; bas zaroorat se zyada kaam hai.

### Optimal

Padosiyon ko ek baar dekhne se badhat mil jaati hai. Pehla aur aakhri bill barabar hon to pehle hi return karo. Warna dono scaled axes aur saare gaps arrays mein nikaalo, sabse bada gap dhoondho, aur tolerance ke andar ka pehla run lo.

## Code likho

Input padho, `pick_depots` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m) hai aur extra space O(m) hai.

Aam galti: Bina scale kiye numbers lena. Hazaaron ka bill aur 100 se chhota k ho to horizontal axis gayab ho jaata hai, isliye pehle dono ko scale karo.

**Log jaancho, dono axes scale karo, line se sabse neeche wala run lo.**
