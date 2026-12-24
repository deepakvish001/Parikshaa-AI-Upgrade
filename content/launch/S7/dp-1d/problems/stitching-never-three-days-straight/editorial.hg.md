## Samasya

**Kaam ke din aise chuno ki total sabse bada ho aur teen din lagataar na hon.**

```text
Input       Output
5           24
5 9 8 1 7
```

Offers 5, 9, 8, 1, 7 hain. Din 2, 3 aur 5 se 24 milta hai. Din 1 jodne par teen din lagataar ho jaate hain, aur din 1, 2, 4, 5 se sirf 22 milta hai.

## Samasya samjho

- `earn[i]` din `i` par kaam ki kamai hai.
- Aaram se 0 milta hai.
- Do din lagataar theek hain, teen nahi.

> **Note:** Saare offers positive hain, phir bhi roz kaam karna allowed nahi.

## Hal tak pahuncho

### Example 1: bade jode aur ek chhota din

6, 2, 6, 6 lo. Har din ke baad states (rest, one, two): (0, 6, 0), (6, 2, 8), (8, 12, 8), (12, 14, 18). Jawab 18, din 1, 3 aur 4 se.

**Kyun ye example?** Chhota doosra din aaram ki natural jagah hai, aur states use bina kisi niyam ke dhoondh lete hain.

### Brute force

Dino ka har set try karo, lagataar teen wale hatao aur best sum rakho. Ye 2^n sets hain.

### Optimal

Aaj kaam kar sakte ho ya nahi, ye sirf abhi ki kaam wali run ki lambai par depend karta hai: 0, 1 ya 2. Teeno ka best total rakho. Aaj aaram kisi ke bhi baad ho sakta hai, to naya `rest` unka maximum hai. Aaj kaam karne par offer `rest` me judta hai (run 1 ho jaati hai) ya `one` me (run 2). 2 wali run aur nahi badh sakti. Ant me teeno me sabse bada jawab hai.

## Code likho

Input padho, `bestStitching` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:stitching-never-three-days-str-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: fixed pattern se har teesre din aaram karna, ya aaram wale din par do ki run wale plan bhool jaana.

**Jab niyam run ko limit kare, to run ki lambai ko state banao.**
