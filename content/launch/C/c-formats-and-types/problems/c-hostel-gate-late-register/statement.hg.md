Hostel gate ka guard late register computer mein type karta hai. Har entry do poore numbers hain: **room** aur late **minutes**. Koi nahi batata ki entries kitni hain, aur kabhi kabhi beech mein koi word aa jaata hai.

**Function `const char *read_register(long long *entries, long long *total)` likho.** Ye input se entries padhta hai, **poori** entries ki ginti `*entries` mein aur unke minutes ka jod `*total` mein rakhta hai, aur **rukne ki wajah return karta hai**:

- `"end"`: ek poori entry ke baad input khatam ho gaya;
- `"junk"`: jahan room number hona chahiye wahan word hai;
- `"half"`: room number padha gaya, par uske baad minutes nahi aaye (input khatam ho gaya, ya word aa gaya).

Padhna aisi pehli jagah par ruk jaata hai; uske baad jo hai wo chhod diya jaata hai. Phir program ginti, jod, point ke baad 2 digits wala average (koi entry na ho to `0.00`) aur wajah print karta hai.
