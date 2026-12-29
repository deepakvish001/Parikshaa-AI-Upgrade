Ek patti ke frames me `k` rang hain, digits `0` se `k−1`. Lagataar `L` frames ek **take** hain.

Chahiye aisi patti jisme **`L` rangon ki har mumkin string theek ek baar take ban kar aaye**. Aisi `k^L` strings hain, isliye patti me theek `k^L + L − 1` frames hote hain.

Shuru ke frames string `shot` hain, aur unhe badla nahi ja sakta.

**`shot` se shuru hone wali lexicographically sabse chhoti poori patti nikaalo.** Pattiyan baayein se digit by digit compare hoti hain. Agar koi poori patti nahi ban sakti, to jawab `-1` hai; ye tab bhi hota hai jab `shot` me ek hi take pehle se do baar ho.

Function `finishStrip(k, L, shot)` likho (Python aur C me: `finish_strip`) jo patti, ya `-1`, string ke roop me lautaye.
