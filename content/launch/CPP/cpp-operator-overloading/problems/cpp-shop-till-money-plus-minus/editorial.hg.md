## Samasya

**Apne banaye type ke liye `till + m` aur `till - m` ko matlab kaise milta hai?**

```text
Input     Output
3         40.50
+ 40 50   53.25
+ 12 75   33.25
- 20 0
```

Galla zero se shuru hota hai, do sales se 40.50 aur 53.25 hota hai, aur return se 33.25 par aa jaata hai.

## Samasya samjho

- Saara paisa paise mein ek `long long` mein hai, to carry ki zaroorat nahi.
- `a - b` negative ho sakta hai, aur `-2.05` sahi galla hai.

> **Note:** operators `a` ya `b` ko nahi badalte; wo nayi value wapas dete hain.

## Hal tak pahuncho

### Example 1: zero se neeche jaane wala galla

0 se shuru karo. 3.00 ki sale `till + m` chalati hai aur 300 paise deti hai. 4.50 ka return `till - m` chalata hai, jo 300 - 450 = -150 deta hai, print hota hai `-1.50`. 1.50 ki sale phir 0 deti hai.

**Kyun ye example?** ismein dono operators lagte hain aur zero paar hota hai, jahan ulta subtraction turant dikh jaata hai.

### Brute force

Saari entries rakho aur har ek ke baad shuru se jodo. 2000 entries par ye lagbhag bees lakh additions hain, aur answer wahi hai jo ek chalte total se milta hai.

### Optimal

Compiler `till + m` ko `operator+(till, m)` padhta hai. To tumhe sirf wahi function likhna hai. Wo dono values `const` reference se leta hai, kyunki unhe badalna nahi hai, aur naya `Money` value se return karta hai, kyunki sum ek nayi cheez hai jo abhi kahin rehti nahi. `operator-` wahi hai, minus sign ke saath.

## Code likho

Ek `Money` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: `b.paise - a.paise` likhna; addition ko order se farak nahi padta, subtraction ko padta hai.

**Operator bas ek function hai jiska naam wo sign hai.**
