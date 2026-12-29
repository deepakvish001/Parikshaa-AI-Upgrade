Tumhe `t` timer readings milti hain, har ek sirf **minutes** me. Har ek ko clock ki tarah print karo: **hours, ek colon, phir minutes**.

- Hours wala hissa poore ghanton ki ginti hai, aage **koi extra zero nahi**, jaise `0`, `7` ya `16666`.
- Minutes wala hissa jo bacha hai wo hai, aur wo **theek 2 digits** me print hota hai, `00` se `59` tak.

To `65` ka matlab `1:05`, `0` ka matlab `0:00`, aur `600` ka matlab `10:00`.

Tumhe `t` readings milti hain. **Har reading ko H:MM form me print karo, har reading ke liye ek line.**

Ek void function `printTime(m)` likho. Ye ek reading ki line print karta hai aur kuch return nahi karta. Program ka main hissa input padhta hai aur har reading ke liye `printTime` ko ek baar bulata hai.
