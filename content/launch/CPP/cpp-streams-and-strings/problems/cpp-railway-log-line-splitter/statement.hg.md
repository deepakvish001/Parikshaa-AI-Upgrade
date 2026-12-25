Station master har train ki ek line rakhta hai, jaise `12951,New Delhi,5 0 -2`: train number, station, aur phir din bhar mein likhe gaye delays minutes mein. Negative delay matlab train jaldi aayi.

**Function `Entry parseLine(const string& line)` likho**, jahan `struct Entry { string train; string station; int count; int total; };`. Ye pehla field, doosra field, teesre field mein kitne delays hain, aur unka sum return karta hai.

Station mein kai words ho sakte hain. Delays ek ya zyada spaces se alag hote hain. Teesra field khaali ho sakta hai, tab `count` aur `total` `0` hain. `main` lines padhta hai, har entry print karta hai, phir saare delays ka total.
