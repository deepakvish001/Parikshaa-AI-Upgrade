## Samasya

**Har row se utna lo jitna wo margin se kam hai, aur mean loss, pay karne wali rows ki ginti aur har score ka slope nikaalo.**

```text
Input             Output
1                 0.82000000 3
5 1 plain         0.00000000 -0.20000000 -0.20000000 0.20000000 0.00000000
2 0.4 -0.5 1 -1
1 1 1 -1 -1
```

Row 2 ka 0.4 sahi side par hai, lekin margin 1 hai, isliye wo 0.6 deti hai. Rows 3 aur 4 galat side par hain aur 1.5 aur 2 deti hain. Paanch rows ka mean 0.82 hai.

## Samasya samjho

- Model sahi ho to side guna score positive hota hai.
- Margin par ya uske paar ki row 0 deti hai aur uska slope 0 hai.
- Mean hamesha `n` se divide hota hai, pay karne wali rows se nahi.

> **Note:** Haan ya na wala loss kabhi poora 0 nahi hota, isliye pakki rows bhi thoda kheenchti rehti hain. Yahan wo chup ho jaati hain, aur sirf mushkil rows model ko shape deti hain.

## Hal tak pahuncho

### Example 1: teen rows, margin 2, squared

Scores 3, 1.5 aur 1, sides 1, 1 aur -1. Gaps -1, 0.5 aur 3 hain. Rows 0, 0.25 aur 9 deti hain, aur mean 9.25 / 3 = 3.083333 hai. Slopes 0, -1 / 3 aur 6 / 3 = 2 hain.

**Kyun ye example?** Gap 3 wali row gap 0.5 wali row se chhe guna zor se kheenchti hai; plain form mein dono barabar kheenchtin.

### Brute force

Loop mein har side ka alag rule likho. Ye sahi hai, lekin dono rules aasani se ulat jaate hain, aur Python har row chalata hai.

### Optimal

Side guna score dono rules ko ek bana deta hai: jitna bada utna achha. Gap margin minus wo product hai, 0 par kata hua. Uska mean, ya uske square ka mean, loss hai, aur 0 se badi entries pay karne wali rows hain. Score ka chhota step gap ko minus side jitna hilata hai, aur square gap ka do guna factor jodta hai. `n` se divide karo.

## Code likho

Input padho, `margin_bill` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Sahi jawab ginkar use loss maan lena. Jo row 0.1 se sahi hai, wo bhi margin 1 hone par pay karti hai.

**Pehle sahi side, phir kaafi doori, uske baad shaanti.**
