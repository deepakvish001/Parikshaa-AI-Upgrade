Ek mithai ki dukaan har order ek **slip** par likhti hai, ek line me bina space ke.

- Slip ek ya zyada **parts** hoti hai jo `+` se jude hote hain.
- Part ek **item** hai, ya `k*item`, yaani us item ki `k` copies.
- Item ya to ek price (poora number) hai, ya ek **combo**: `( )` ke andar likhi poori slip.

**Offer:** agar kisi combo ke andar seedhe **3 ya zyada** parts hain, to uska sabse sasta part free hai. Part ka price uske `k` ke baad, aur uske andar ke saare offers ke baad liya jaata hai. Sirf ek part free hota hai, chahe kai parts barabar sasti hon. 1 ya 2 parts wale combo par koi offer nahi. Poori slip khud combo nahi hai, to us par offer nahi lagta.

**Batao customer kitna paisa dega.**

Function `billTotal(slip)` likho (Python aur C me: `bill_total`).
