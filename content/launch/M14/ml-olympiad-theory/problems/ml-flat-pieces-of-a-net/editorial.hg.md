## Samasya

**Plane par ek chhote ReLU net ki bend lines, corners aur flat pieces theek theek gino.**

```text
Input      Output
2          3 3 7
3          3 1 6
1 0 0 1
0 1 0 1
1 1 -1 2
3
1 0 0 1
0 1 0 1
1 1 0 2
```

Teen corners wali teen lines 1 + 3 + 3 = 7 pieces deti hain. Ek hi corner se guzren to 1 + 3 + 2 = 6.

## Samasya samjho

- Row (0, 0) constant banati hai, mod kabhi nahi.
- Jo rows ek doosre ke multiple hain, negative bhi, unki line ek hi hai.
- Har bend line bina ant ke chalti hai; corner par nahi rukti.

> **Note:** Ye ginti batati hai ki net kitna kuch bana sakta hai. General position mein `n` units ke saath ye $1 + n + n(n-1)/2$ hai, plane mein ek layer ka sabse zyada.

## Hal tak pahuncho

### Example 1: line jo hai aur phir nahi hai

Units 2 max(0, x), max(0, -2x) aur max(0, y). Pehle do x = 0 par 2 aur 2 ki taakat se mudte hain, milkar 4, isliye do lines aur 4 pieces. Doosre ka output weight -1 ho to taakat 2 aur -2 hai. Sum 0 hai: dono milkar 2x banate hain, ek flat formula, aur sirf 2 pieces bachte hain.

**Kyun ye example?** Ye unit ke jaagne ko net ke mudne se alag karta hai.

### Brute force

Har line ke dono taraf kadam rakho, phir saari pattiyon mein sample points jaancho. Ye lagbhag n^4 kaam hai.

### Optimal

Ek unit ki line paar karne par gradient $c$ guna uski row se badalta hai, jaage hue side ki taraf; kisi bhi side se dekho, mod $c \cdot \|row\|$ hai. Isliye ek line ke units jud jaate hain, aur whole numbers mein unke greatest common divisor yahi kaam karte hain. Pieces ke liye lines ek ek karke jodo: $q$ points par kati line ke $q + 1$ hisse hain, aur har hissa ek piece ko do karta hai. Isliye `m` lines wala corner `m - 1` baar gina jaata hai.

## Code likho

Input padho, `flat_pieces` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^2 log n) hai aur extra space O(n^2) hai.

Aam galti: Corners ko decimals ki tarah compare karna. Yahan alag corners 0.00001 se bhi paas ho sakte hain.

**Pehle milao, phir kaato, ant mein gino, aur poore raaste whole numbers mein raho.**
