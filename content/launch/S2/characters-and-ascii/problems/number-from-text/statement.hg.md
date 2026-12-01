Jaipur ke parcel office me sorting machine har parcel number ko **digits ke code** ki tarah print karti hai, hamesha baayein taraf zeros jod kar. Parcel 7 `007` ya `0000007` ki tarah bhi print hota hai.

Clerk Mrs. Rathore asli number apne register me likhti hain, aur agle parcel ke liye unhe **agla** number bhi chahiye.

**Har code ke liye wo number print karo jo code dikhata hai, bina aage ke zeros ke, aur wo number plus 1.**

Code me 18 digits tak ho sakte hain, to number 999999999999999999 jitna bada ho sakta hai. Ye 32-bit `int` ki pahunch se bahut aage hai, isliye 64-bit type use karo (C++ me `long long`, Java me `long`).

Function `toNumber(s)` likho. Ise ek code `s` milta hai aur ye number 64-bit integer ki tarah lautata hai. Number digits se khud `c − '0'` ki madad se banao; `stoll`, `Long.parseLong` ya `int(s)` jaisa library function **mat bulao**. Baaki program codes padhta hai aur har number aur number plus 1 print karta hai.

Sirf zeros wala code 0 dikhata hai.
