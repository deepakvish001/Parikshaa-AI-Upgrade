Railway parcel office ke address labels aise hote hain: `Agra,12-B Old Road-282001`: city, comma, street wala hissa, aur **aakhri** `-` ke baad pin code. Kuch naam badal gaye hain, aur har label theek karna hai.

**Teen functions likho.**

- `string fixAddress(string s, const string& from, const string& to)` har jagah `from` ko `to` se badalta hai. Occurrences left se right dhundi jaati hain aur overlap nahi karti. Abhi daala gaya text **dobara search nahi hota**.
- `int pinOf(const string& s)` aakhri `-` ke baad wala number return karta hai.
- `string cityOrder(const string& s, const string& home)` city (pehle `,` se pehle ka sab) ko `home` se dictionary order mein compare karke `BEFORE`, `SAME` ya `AFTER` return karta hai.

`main` har label ko pehle function se theek karta hai, phir theek hua label baaki do ko deta hai, aur teeno results print karta hai.
