`Agra,12-B Old Road-282001` jaise address labels par teen functions likho: city, comma, street part, aur **aakhri** `-` ke baad pin code.

- `string fixAddress(string s, const string& from, const string& to)`: `from` ki har occurrence ko `to` se badlo. Occurrences left se right milti hain aur overlap nahi karti. Abhi daala gaya text **dobara search nahi hota**.
- `int pinOf(const string& s)`: aakhri `-` ke baad wala number.
- `string cityOrder(const string& s, const string& home)`: city (pehle `,` se pehle sab) ko `home` se dictionary order mein compare karke `BEFORE`, `SAME` ya `AFTER` do.

`main` har label pehle function se theek karta hai, theek label baaki do ko deta hai, aur teeno results print karta hai.
