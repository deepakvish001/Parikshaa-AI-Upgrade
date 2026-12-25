Airport city me `n` shuttle stops hain, `1` se `n` tak number. `r` shuttle routes hain. Route `j` `k_j` stops ki ek list hai jis kram me wo visit hote hain, aur wo sirf ek taraf chalti hai. Ek stop route me ek se zyada baar aa sakta hai.

Route `j` ke shuttles uske pehle stop se minutes `0, p_j, 2p_j, 3p_j, ...` par nikalte hain, hamesha. Route ke `i`-we stop se agle stop tak `t_i` minutes lagte hain. Shuttle kisi stop par rukta nahi.

Ek guest minute `0` par stop `1` par hai aur usse stop `n` wale terminal pahunchna hai. Guest apne stop par maujood kisi bhi shuttle me chadh sakta hai, usi minute bhi jab wo wahan pahuncha ho, jitna chahe baith sakta hai, aur kisi bhi stop par utar sakta hai. Shuttle badalne me koi time nahi lagta.

**Sabse pehla minute batao jab guest stop `n` par ho sakta hai, ya `-1` agar namumkin ho.**

Function `earliestArrival` likho (Python aur C me: `earliest_arrival`).
