## Samasya

**Wo k din wale stretches gino jinme kam se kam w geele din aur zyada se zyada s millimetre baarish ho.**

```text
Input          Output
6 3 2 10       3
4 0 6 1 0 12
```

Chaaron stretches me do geele din hain, par sirf pehle teen ka total 10 mm tak hai, to jawab 3 hai.

## Samasya samjho

- Geela din wo hai jisme 0 se zyada baarish ho.
- Dono shartein usi k din ke stretch par lagni chahiye.
- Stretches ek doosre par chadh sakte hain, aur har shuruaati din alag gina jaata hai.

> **Note:** Kul n - k + 1 stretches hain, aur har ek pichhle wale se sirf do dinon se alag hai.

## Hal tak pahuncho

### Example 1: ek chhota hafta

Baarish 2, 0, 3, 5 lo, k = 2, w = 1 aur s = 4. Window (2, 0) ka total 2 aur ek geela din hai, to achhi hai. Window (0, 3) ka total 3 aur ek geela din, to achhi hai. Window (3, 5) ka total 8 hai, bahut zyada. Jawab 2 hai.

**Kyun ye example?** Isme ek window sirf baarish ki limit ki wajah se fail hoti hai, jabki geele din kaafi hain.

### Brute force

Har shuruaat ke liye saare k din dobara padho. n = 100000 aur k = 50000 par ye karib 2.5 billion steps hai.

### Optimal

Window ki total baarish aur geele dinon ki ginti rakho. Har naye din ko dono me jodo. Agar window me k se zyada din ho gaye, to sabse purana din dono se hatao. Jab window me k din hon, tab `wet >= w` aur `total <= s` check karo.

## Code likho

Input padho, `goodStretches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:camping-weeks-rainy-not-floode-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: din nikalte waqt total badalna par geele dinon ki ginti bhool jaana. Tab ginti sirf badhti rehti hai.

**Ek din andar, ek din bahar: fixed window ek saath kai numbers sambhal sakti hai.**
