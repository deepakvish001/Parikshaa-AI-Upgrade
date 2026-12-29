`struct Entry { string train; string station; int count; int total; };` ke liye `Entry parseLine(const string& line)` likho. Line `12951,New Delhi,5 0 -2` jaisi hoti hai: train number, station, phir delays minutes mein (negative matlab jaldi).

Pehla field, doosra field, teesre field mein kitne delays hain, aur unka sum lautaao.

Station mein kai words ho sakte hain. Delays ek ya zyada spaces se alag hain. Teesra field khaali ho sakta hai, tab `count` aur `total` `0`.

`main` lines padhta hai, har entry print karta hai, phir saare delays ka total.
