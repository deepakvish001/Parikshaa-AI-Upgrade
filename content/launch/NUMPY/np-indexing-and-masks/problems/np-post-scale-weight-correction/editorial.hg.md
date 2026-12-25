## Samasya

**Ek hi array par do range corrections kaise lagayein ki koi parcel do baar theek na ho?**

```text
Input           Output
1               2 11 10 15 20 22
5 10 20 3
8 10 15 20 25
```

Limits 10 aur 20 hain aur step 3. Reading 8, 11 ban jaati hai aur 25, 22. Readings 10, 15 aur 20 range ke andar hain aur waisi rehti hain.

## Samasya samjho

- Dono rules badlav se pehle wali readings dekhte hain.
- Jo array aaya hai wahi badalna chahiye; naya array kho jaayega.

> **Note:** theek ki hui value range ke bahar, yahan tak ki negative bhi ho sakti hai, aur ye theek hai.

## Hal tak pahuncho

### Example 1: range ke paar chhalaang

Readings 1 aur 9 lo, lo = 4, hi = 6 aur step = 7. Masks hain light = True, False aur heavy = False, True. Jodne par 8 aur 9, phir ghatane par 8 aur 2. Jodne ke baad dobara compare karte to 8 heavy gina jaata aur wapas 1 ho jaata.

**Kyun ye example?** pehla parcel theek hone ke baad upar wali limit ke paar chala jaata hai.

### Brute force

`if` aur `elif` wala loop har reading ko ek baar dekhta hai, to kisi parcel par dono rules nahi lagte. Sahi hai, par jo NumPy ek sweep mein karta hai uske liye ye dheema Python hai.

### Optimal

`w < lo` jaisa comparison ek naya boolean array banata hai jo baad mein nahi badalta. Isliye pehle `light` aur `heavy` save karo. Phir `w[light] += step` seedha `w` mein likhta hai, kyunki mask se assignment original ko badalta hai. Dhyan do ki sirf `x = w[light]` likhna copy hota. Answer ke liye dono masks ke True gino.

## Code likho

Input padho, `correct` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: doosra mask pehli assignment ke baad banana, jisse halka parcel bhaari bhi maan liya jaata hai.

**Faisla purani values se karo, phir likho.**
