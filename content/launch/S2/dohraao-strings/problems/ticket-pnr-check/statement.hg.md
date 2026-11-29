Nagpur railway station par Imran ticket counter ke liye ek chhota checker likhta hai. Passenger ek **PNR** bolta hai, aur checker batata hai ki wo asli ho sakta hai ya nahi.

PNR valid hai jab wo **teen niyam** maane, **isi kram me** jaanche hue:

1. Usme **theek 10 characters** hon. Nahi to jawab `LENGTH` hai.
2. Har character ek **digit** `0` se `9` ho. Nahi to jawab `NOT_DIGITS` hai.
3. **Aakhri digit**, **pehle 9 digits ke jod modulo 10** ke barabar ho. Nahi to jawab `CHECKSUM` hai.

Agar teeno niyam sahi hain, to jawab `VALID` hai. Jab koi string ek se zyada niyam tode, to sirf **pehla** toda hua niyam print karo. Jaise, `PNR-12345678` me 12 characters hain aur letters bhi, aur jawab `LENGTH` hai.

`1234567895` ke liye: pehle 9 digits ka jod `45` hai, aur `45 % 10 = 5`, jo aakhri digit hai, to ye `VALID` hai.

**Har string ke liye `VALID` ya us pehle niyam ka naam print karo jo wo todti hai.**

Starter code sirf dhaancha deta hai. Padhna, hal karna aur print karna tum khud likhte ho.
