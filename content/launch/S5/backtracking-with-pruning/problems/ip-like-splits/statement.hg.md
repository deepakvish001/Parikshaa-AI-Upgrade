Digit string `s` me 3 dots lagakar valid code banane ke saare tareeke aur unki ginti print karo.

Valid code me theek 4 numbers hote hain, har digit order me use hota hai, jaise `12.0.255.7`, aur har number:

- `0` se `255` tak hai;
- me leading zero nahi: `0` theek hai, par `00`, `01` ya `007` nahi.

`12.0.255.7` ke dots hata do to string `1202557` banti hai.

Codes is order me print karo: numbers ki **lambaiyan** left se right compare karo; pehli alag jagah par **chhote** number wala code pehle aata hai. To `1.0.20.3`, `10.2.0.3` se pehle hai: pehle number ki lambai 1 hai, doosre me 2. Koi valid code na ho to sirf `0` print karo.

**Har string ke liye codes, phir unki ginti print karo.**

Recursive function `place(part, pos, ...)` likho: `part` numbers rakhe ja chuke hain, agla position `pos` se shuru hota hai. Lambai 1, 2 aur 3, isi order me try karo. Prune: bache digits zaroori numbers se kam hon, ya unke 3 guna se zyada, to ruk jao. `findCodes(s)` likho (Python aur C me: `find_codes`) jo search shuru kare.
