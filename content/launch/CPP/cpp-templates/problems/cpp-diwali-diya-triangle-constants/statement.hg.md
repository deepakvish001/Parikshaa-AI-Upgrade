Diwali par ek society diyon ko triangle mein sajati hai: pehli row mein `1` diya, doosri mein `2`, aur row number `r` mein `r` diye. Planning sheet program chalne se pehle hi tay hoti hai, isliye uske kuch numbers **compiler ko pata** hone chahiye.

**Do function templates likho jo compile time par chalein**, `T` ke liye jo `int` ya `long long` ho:

- `diyasNeeded<T>(rows)` `rows` rows wale triangle ke diyon ki ginti `T` mein lautata hai.
- `rowsFrom<T>(diyas)` sabse zyada poori rows ki ginti `T` mein lautata hai jo `diyas` diyon se ban sakti hain.

Inke aas paas ka program likha hua hai. Wo inke results ko array size aur template argument ki jagah use karta hai, jo sirf `constexpr` functions ke saath chalta hai. Wo inhe run time par padhi values se bhi call karta hai. `diyas` `10^18` tak ho sakta hai, isliye ek ek row try karna bahut slow hai.
