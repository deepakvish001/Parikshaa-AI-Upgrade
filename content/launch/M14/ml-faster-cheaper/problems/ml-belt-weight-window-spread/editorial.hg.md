## Samasya

**Readings ki lambi list ke har poochhe gaye hisse ka mean aur variance do.**

```text
Input                 Output
1                     5.000000 5.000000
4 3                   7.000000 1.000000
4.00 6.00 8.00 2.00   2.000000 0.000000
0 1 3
3 2 3
```

Chaar readings 4, 6, 8, 2 ka mean 5 hai, aur unke squared distances ka sum 20 hai, isliye variance 5 hai.

## Samasya samjho

- Dono sire `a` aur `b` hisse mein aate hain.
- Variance ko readings ki ginti se divide karte hain.
- Readings bahut badi ho sakti hain, par ek case mein sab ek doosre se 100 ke andar hain.

> **Note:** `float64` lagbhag 16 digits rakhta hai. Das lakh ke square mein point se pehle 13 digits hain, aur aise 40000 squares ke running sum ko 17 chahiye.

## Hal tak pahuncho

### Example 1: teen readings

101, 103, 108 lo. Mean 104 hai, isliye chhote numbers -3, -1, 4 hain. Running sums 0, -3, -4, 0 hain aur squares ke 0, 9, 10, 26. Aakhri do readings ke liye: sum 0 - (-3) = 3, squares 26 - 9 = 17. Mean 1.5 + 104 = 105.5 hai aur variance 8.5 - 2.25 = 6.25.

**Kyun ye example?** 103 aur 108 dono 105.5 se 2.5 door hain, aur 2.5 ka square 6.25 hai, isliye chhota raasta sahi baithta hai.

### Brute force

Har hisse ko shuru se jodo. 150000 tak lambe 30000 hisson ke saath ye chaar billion se zyada steps hain.

### Optimal

Saari readings ko same maatra se khiskane par unki apne mean se doori nahi badalti. Isliye pehle poori list ka mean ghatao; jo bacha wo size mein 100 se zyada nahi. In numbers aur inke squares ke running sums banao, aage ek 0 rakh kar. Phir har hissa dono ka ek ek difference hai, aur uske mean ko ghatayi hui maatra wapas milti hai.

## Code likho

Input padho, `window_stats` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + q) hai aur extra space O(n + q) hai.

Aam galti: Kachchi readings ka square lena. Formula kaagaz par sahi hai, phir bhi das lakh ke paas jawab poore units se galat ho sakte hain.

**Pehle centre karo, phir jodo: chhote numbers apne digits bachate hain.**
