Do function templates likho jo **compile time par chalein**, `T` `int` ya `long long` ke liye. Diyas triangle mein rakhe jaate hain: pehli row mein `1` diya, doosri mein `2`, aur row number `r` mein `r`.

- `diyasNeeded<T>(rows)`: `rows` rows wale triangle mein diyas ki ginti, `T` mein.
- `rowsFrom<T>(diyas)`: `diyas` diyas se zyada se zyada kitni poori rows ban sakti hain, `T` mein.

Program results ko array sizes aur template arguments ki tarah use karta hai, jo sirf `constexpr` functions se hota hai. Wo run time par padhi values se bhi call karta hai. `diyas` `10^18` tak ho sakta hai, to ek-ek row try karna bahut slow hai.
