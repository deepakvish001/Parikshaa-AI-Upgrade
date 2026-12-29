**Function `const char *read_register(long long *entries, long long *total)` likho.** Ye do poore numbers wali entries padhta hai, **room** aur late **minutes**, jab tak input khatam na ho ya beech mein koi word na aa jaaye.

Ye **poori** entries ki ginti `*entries` mein aur unke minutes ka jod `*total` mein rakhta hai, aur **rukne ki wajah return karta hai**:

- `"end"`: ek poori entry ke baad input khatam ho gaya;
- `"junk"`: jahan room number hona chahiye wahan word hai;
- `"half"`: room number padha gaya, par uske baad minutes nahi aaye (input khatam ho gaya, ya word aa gaya).

Padhna aisi pehli jagah par ruk jaata hai; uske baad jo hai wo chhod diya jaata hai. Phir program ginti, jod, point ke baad 2 digits wala average (koi entry na ho to `0.00`) aur wajah print karta hai.
