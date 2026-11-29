Ye line ab bhi galat hai, chahe nateeje ka dabba 64-bit hai:

```text
long long area = length * width;    // length and width are int
```

Computer pehle do `int` ka guna **int me** karta hai, overflow hota hai, aur phir tooti value bade dabbe me daalta hai. **Baayein taraf ke dabbe ka type farq nahi daalta; daayein taraf ke types daalte hain.**

Hal hai operation hone se **pehle** uski ek taraf ko 64-bit banana:

- C++: `1LL * length * width` (`1LL` 64-bit ka 1 hai, isliye poori chain 64-bit me hoti hai), ya `(long long) length * width`.
- Java: `(long) length * width`.

Galat jagah poore nateeje ke aas-paas hai: `(long) (length * width)` pehle `int` me guna karta hai aur tooti value ko cast karta hai. Udaharan 3 sabse bade `int` me 1 safe tareeke se jodta hai, jod 64-bit me karke.
