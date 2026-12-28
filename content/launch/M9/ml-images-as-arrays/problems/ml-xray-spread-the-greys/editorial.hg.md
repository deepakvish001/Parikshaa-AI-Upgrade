## Samasya

**Photo ke greys ko gino aur unhe phailao, taaki zyada aane wale greys ko zyada jagah mile.**

```text
Input             Output
2                 100:2 101:3 102:1 103:2
2 4               0 170 128 0
100 102 101 100   255 128 128 255
103 101 101 103   90:3
1 3               90 90 90
90 90 90
```

Case 1 mein 100 se 103 tak ke greys mein 2, 3, 1 aur 2 pixels hain. m = 2 aur N - m = 6 ke saath wo 0, 128, 170 aur 255 par jaate hain.

## Samasya samjho

- `hist` mein hamesha 256 entries hain, un greys ke liye bhi jo kabhi nahi aate.
- $F(v)$ mein grey `v` wale pixels bhi gine jaate hain.
- Aadha upar jaata hai, aur `np.round` aisa nahi karta.

> **Note:** Greys ka order kabhi nahi badalta: jo pixel gehra tha wo baad mein zyada chamakdar nahi hota. Sirf dooriyan badalti hain.

## Hal tak pahuncho

### Example 1: chhoti si film

Greys 20, 20, 21, 21, 21, 90 hain. N = 6, m = 2, isliye N - m = 4. Grey 20 se 0 banta hai. Grey 21 ka F = 5 hai, isliye 255 · 3 / 4 = 191.25, yaani 191. Grey 90 se 255 banta hai.

**Kyun ye example?** 20 se 21 ka step chhota sa tha, par us par teen pixels khade hain, isliye use badi chhalaang milti hai.

### Brute force

Har aane wale grey ke liye us tak ke saare pixels dobara gino. Isme poori photo 256 baar tak padhni padti hai.

### Optimal

Naya grey sirf purane grey par depend karta hai, isliye 256 jawab kaafi hain. `np.bincount` `minlength=256` ke saath saare greys ek baar mein ginta hai, aur running sum un counts ko F bana deta hai. Poori table ke liye formula whole numbers mein nikalo, `(2 * a + b) // (2 * b)`, aur nayi photo `table[photo]` se padho. Sabse chhote grey se neeche ke greys ko ajeeb entry milti hai, par koi pixel use nahi maangta.

## Code likho

Input padho, `spread_greys` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(HW) hai aur extra space O(HW) hai.

Aam galti: `m` ko chhod dena. Tab sabse gehra grey 0 nahi banta, aur photo jitni saaf ho sakti thi usse feeki rehti hai.

**Gino, jodo, table mein dekho: ek chhoti table har pixel ka kaam kar deti hai.**
