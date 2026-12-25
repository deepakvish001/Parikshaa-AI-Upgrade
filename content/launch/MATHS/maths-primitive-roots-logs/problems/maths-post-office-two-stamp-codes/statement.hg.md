Post office har parcel par ek secret code `x` likhta hai, `0` se `p - 1` tak ka poora number, jahan `p` **prime** hai. Do machines parcel par stamp lagati hain. Pehli `x^k mod p` chhaapti hai aur doosri `x^m mod p`. (`mod` matlab bhag ke baad remainder.) Clerk dono stamps `a` aur `b` padhta hai.

**Har wo code `x` dhoondho jisme `x^k mod p = a` aur `x^m mod p = b` ho.**

Ye vaada hai ki `k`, `m` aur `p - 1` ka greatest common divisor zyada se zyada `50000` hai.

Function `secretCodes(p, k, m, a, b)` likho (Python aur C me: `secret_codes`) jo codes badhte kram me lautaye.
