Ek film crew lamp ke rangon ki ek lambi patti shoot karta hai, ek baar me ek frame. Kul `k` rang hain, jo digits `0` se `k−1` tak likhe jaate hain. Lagataar `L` frames ko ek **take** kehte hain.

Editor ko aisi patti chahiye jisme **`L` rangon ki har mumkin string theek ek baar take ban kar aaye**. Aisi `k^L` strings hain, isliye patti me theek `k^L + L − 1` frames hote hain.

Shuru ke frames shoot ho chuke hain: wo string `shot` hai, aur unhe badla nahi ja sakta.

**`shot` se shuru hone wali lexicographically sabse chhoti poori patti nikaalo.** Do pattiyan baayein se digit by digit compare hoti hain, aur pehle farak par chhota digit jeetta hai. Agar koi poori patti nahi ban sakti, to jawab `-1` hai. Ye tab bhi hota hai jab `shot` me ek hi take pehle se do baar ho.

Function `finishStrip(k, L, shot)` likho (Python aur C me: `finish_strip`) jo patti, ya `-1`, string ke roop me lautaye.
