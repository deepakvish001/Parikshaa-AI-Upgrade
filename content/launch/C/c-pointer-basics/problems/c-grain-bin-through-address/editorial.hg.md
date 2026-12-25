## Samasya

**Function `main` ke bin mein kaise jodta hai, aur use zero se neeche jaane se kaise rokta hai?**

```text
Input   Output
10 20   15 20
3       15 12
1 5     12 12
2 -8
1 -3
```

Gehun 10 se aur chawal 20 se shuru hota hai. Gehun mein 5 daalne par 15. Chawal se 8 nikalne par 12. Gehun se 3 nikalne par 12.

## Samasya samjho

- `&wheat` matlab "`wheat` kahan rehta hai". Function ko wahi jagah `bin` mein milti hai.
- `*bin` matlab "us jagah ka number". Usme likhne se `wheat` hi badalta hai.
- Negative `kg` matlab nikalna, aur weight zero par ruk jaata hai.

> **Note:** C copies bhejta hai. Jis function ko sirf `wheat` mile, wo apni copy hi badal sakta hai, aur kuch nahi.

## Hal tak pahuncho

### Example 1: zyada nikalna

Maan lo bin mein 6 hai aur `kg` -10 hai. Pehle `*bin = *bin + kg` caller ke variable mein -4 rakhta hai. Check `*bin < 0` true hai, isliye `*bin = 0` chalta hai. Ab `main` ko 0 dikhta hai. Uske baad `kg` 2 ho to bin mein 2 hoga.

**Kyun ye example?** isme dono niyam dikhte hain, address se likhna aur zero par rukna.

### Brute force

Ek function likh sakte ho jo weight le, naya weight return kare, aur `main` use store kare. Ek value ke liye ye chalta hai, par yahan function kuch return nahi karta. Parameter `kg` ya `*bin` ki local copy badalne ka bahar koi asar nahi hota.

### Optimal

Sahi bin ka address `bin` mein aata hai, isliye ek hi function gehun aur chawal dono ke liye kaam karta hai. `*bin` mein `kg` jodo. Result negative ho to `*bin` ko 0 kar do. Kuch return nahi karna padta, kyunki change caller ke variable mein pehle hi ho chuka hai. Har call constant time leti hai.

## Code likho

Input padho, `changeBin` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: `int w = *bin; w += kg;` likhna aur `w` ko wapas store na karna, to bin kabhi nahi badalta.

**`&` address deta hai, `*` us jagah par le jaata hai.**
