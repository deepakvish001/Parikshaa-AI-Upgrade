`int shelf[n][5]` ke **teen functions likho**: `n` shelves, har ek par `5` boxes, har box mein kuch test tubes. 20 paper tags bhi hain, `int *tag[20]`: **20 pointers ka array**, har ek ek box ko. Jabki `int (*one)[5]` 5 boxes wali **poori shelf ka ek pointer** hai. Saare numbers `0` se shuru hote hain.

- `void tie_tag(int *tag[], int t, int (*shelf)[5], int s, int b)` tag `t` ko shelf `s` ke box `b` se baandhta hai.
- `int shelf_of(int (*shelf)[5], int n, const int *box)` us shelf ka number deta hai jisme address `box` wala box hai.
- `int shelf_total(int (*one)[5])` us shelf ki test tubes ki ginti deta hai jise `one` point karta hai.

Tag hamesha apne box ke saath rehta hai: uske through tubes jodne par shelf badalti hai. Program tubes jodta hai aur print karta hai. Sawaal bahut hain.
