**`t` codes me har ek ke liye wo number print karo, bina aage ke zeros ke, aur wo number plus 1.**

Code digits ki string hai, jiske aage zeros ho sakte hain: parcel 7 `007` ya `0000007` hota hai. Code me 18 digits tak ho sakte hain, to number 999999999999999999 tak, jo 32-bit `int` se bahut aage hai: 64-bit type lo (C++ me `long long`, Java me `long`).

`toNumber(s)` likho, jo code `s` ka number 64-bit integer me return kare. Ise digits se `c − '0'` se khud banao; `stoll`, `Long.parseLong` ya `int(s)` jaisa library function **mat bulao**. Aas-paas ka program har number aur number plus 1 print karta hai.

Sirf zeros wala code 0 hai.
