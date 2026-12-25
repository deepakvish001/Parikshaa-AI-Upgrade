Honey bharne wali line par ek meter hai jo ghoom kar wapas shuru ho jaata hai. Wo sirf `0` se `m - 1` tak ka ek poora number dikhata hai.

Day `0` par meter `b` dikhata hai. Har agle din wo `a` se badhta hai, aur jab bhi `m` ya usse zyada ho jaaye, `m` ghata diya jaata hai. To day `t` par wo `(b + a·t) mod m` dikhata hai.

Manager kisi din ko **record day** likhta hai agar us din ki reading pehle ke saare dinon ki readings se **strictly kam** ho. Day `0` se pehle koi din nahi, to wo hamesha record day hai.

Meter days `0, 1, ..., N - 1` par dekha jaata hai. **Batao kitne record days hain, aur aakhri record day kaunsa hai.** Tumhe `T` aisi alag-alag lines ka jawab dena hai.

Function `recordLows(N, m, a, b)` likho (Python aur C me: `record_lows`) jo ek line ke liye ye do numbers lautaye.
