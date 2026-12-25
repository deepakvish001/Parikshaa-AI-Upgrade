## Samasya

**Visits ke order mein har visit ki ek reading kaise ikatthi karein?**

```text
Input               Output
1                   986 1002 1010
4 3
986 1002 975 1010
1 2 4
```

Visits 1, 2 aur 4 hain, yaani `temps` ki positions 0, 1 aur 3, isliye wahan ki values print hoti hain.

## Samasya samjho

- `beds` ka order hi answer ka order hai.
- Jo bed `beds` mein do baar hai wo do values deta hai.

> **Note:** bed numbers `1` se shuru hote hain, array positions `0` se.

## Hal tak pahuncho

### Example 1: wapas aane wala round

Maan lo `temps` hai `[960, 1010, 990]` aur `beds` hai `[2, 3, 2]`. Tab `beds - 1` hai `[1, 2, 1]`. Position 1 par 1010 hai, position 2 par 990, aur position 1 phir maangi gayi, to result `[1010, 990, 1010]` hai.

**Kyun ye example?** isme ek repeated position hai aur order beds ke order se alag hai.

### Brute force

Visits par loop chalao aur `temps[b - 1]` ko list mein append karo. Ye sahi hai aur har visit par ek step leta hai, par steps Python mein chalte hain, jo NumPy ke apne loop se kaafi dheere hai.

### Optimal

Integers ke array ko index ki tarah use kar sakte hain. `temps[beds - 1]`, ya `np.take(temps, beds - 1)`, `beds` jitni length ka naya array banata hai, jisme entry `i` hai `temps[beds[i] - 1]`. Ghatane se naya array banta hai, isliye `beds` khud waisa hi rehta hai. Result ek copy hai: baad mein use badlo to `temps` nahi badlega. Boolean mask ye kaam nahi kar sakta, kyunki mask har position ke liye sirf haan ya na kehta hai aur original order rakhta hai.

## Code likho

Input padho, `round_readings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k) hai aur extra space O(k) hai.

Aam galti: `np.isin` jaisa mask use karna, jo repeated visits gira deta hai aur order bhool jaata hai.

**Integer index array apne order mein jawab deta hai, har entry ke liye ek baar.**
