2 aur programs, har ek C++ aur Java me. Inhe chalao aur numbers ko upar ke niyamon se milao.

**Hal kiya udaharan 3: bada array, safe tareeke se.** 10^6 `int` values global array (C++) ya `new` se bane `static` array (Java) me, aur 10^6 `long long` / `long` values `vector` ya `new long[]` me. Stack par kuch bada nahi hai, to ye kisi bhi judge par chalta hai. Program dono arrays bharta hai, 2 jod print karta hai, aur unka size print karta hai: 4 MB aur 8 MB.

**Hal kiya udaharan 4: kya plan 256 MB me fit hota hai?** Solution likhne se pehle uske arrays likho aur jodo. Program ye 7 plans ke liye karta hai, poore MB tak upar round karke. 3 lines dekho:

- 5000 × 5000 ka `long long` grid 200 MB hai. Fit hota hai, par baaki cheezon ke liye thodi hi jagah;
- Java me 10^7 boxed `Integer` values har ek lagbhag 20 bytes leti hain (lagbhag 16 bytes ka object aur 4-byte reference), to 200 MB, `int` array ke 40 MB ka 5 guna;
- 10^7 ke 3 `long long` arrays 240 MB banate hain. Kaagaz par fit hai; asal me, program aur input upar se jodo to bahut kareeb hai. Unke 4 saaf fit nahi hote.
