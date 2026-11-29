2 aur programs, har ek C++ aur Java me.

**Hal kiya udaharan 3: bada array, safe tareeke se.** 10^6 `int` values global array (C++) ya `new` se bane `static` array (Java) me, aur 10^6 `long long` / `long` values `vector` ya `new long[]` me. Stack par kuch bada nahi. Ye 2 jod aur upar round kiye size print karta hai: 4 MB aur 8 MB.

**Hal kiya udaharan 4: kya plan 256 MB me fit hota hai?** Code se pehle arrays jodo. Program ye 7 plans ke liye karta hai, 1 MB = 1048576 bytes leke. 3 lines dekho:

- 5000 × 5000 ka `long long` grid 191 MB hai: fit hota hai, thodi jagah bachti hai;
- Java me 10^7 boxed `Integer` values har ek lagbhag 20 bytes leti hain (16-byte object aur 4-byte reference): 191 MB, 39 MB wale `int` array ka 5 guna;
- 10^7 ke 3 `long long` arrays 229 MB hain: kaagaz par theek, asal me bahut kareeb. 4 fit nahi hote.
