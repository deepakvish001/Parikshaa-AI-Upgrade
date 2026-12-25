Library mein do shelves, A aur B, ka apna apna text hai. **Book code** matlab theek do capital letters aur unke baad teen digits, jaise `CS101`, jiske theek pehle ya baad koi letter ya digit na ho.

**Class `CodeScanner` likho.** `new CodeScanner(text)` text mein apni position rakhta hai, jo `0` se shuru hoti hai.

- `next()` wo pehla code dhoondhta hai jo position **par ya uske baad shuru** hota hai. Wo `[code, start]` return karta hai, jahan `start` uske pehle character ka index hai, aur position code ke theek baad le jaata hai. Koi na mile to `null` return karta hai aur position wapas `0` ho jaati hai.
- `seek(p)` position ko `p` karta hai. Code asli hai ya nahi, ye hamesha **poore** text se tay hota hai, `p` ke paas bhi.

Program har shelf ke liye ek scanner banata hai aur unke calls mix karta hai.
