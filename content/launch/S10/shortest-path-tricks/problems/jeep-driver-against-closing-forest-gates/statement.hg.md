**Wo sabse chhota time `T` nikalo ki ek jeep gaon `1` se `T` minute ke andar gaon `n` zaroor pahunch sake, gatekeeper kuch bhi kare.** Agar gatekeeper use kabhi pahunchne hi na de, ya time jitna chahe utna bada kar sake, to jawab `-1` hai.

- Har sadak do gaon jodti hai, dono taraf chalti hai aur `w` minute leti hai.
- **Har sadak ke dono siron** par ek gate hai.
- **Jab bhi jeep kisi gaon par pahunchti hai** (shuru me bhi), gatekeeper pehle wahan ke kuch gates band kar sakta hai.
- Band gate sirf us sadak se is gaon se bahar jaana rokta hai.
- Driver band gates dekh kar koi bhi sadak leta hai jiska yahan wala gate khula ho.
- Jeep ke nikalte hi gates khul jaate hain.
- Kul milakar gatekeeper **zyada se zyada `K` gates** band kar sakta hai. Har baar band karna ginta hai, chahe wahi gate pehle bhi band hua ho. Wo sab jaante hue tay karta hai ki kab kare.
- Gaon ki har sadak band ho to driver hamesha ke liye phans jaata hai.
- Jeep gaon `n` pahunchte hi yatra khatam.

Function `guaranteedTime(n, closures, roads)` likho (Python aur C me: `guaranteed_time`) jo ye time lautaye. `closures` `K` hai.
