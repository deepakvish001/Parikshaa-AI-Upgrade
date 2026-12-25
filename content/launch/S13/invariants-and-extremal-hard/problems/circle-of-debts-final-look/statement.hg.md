Ek chess club ke `n` bachche ghere me baithe hain. Bachche `i` ke paas ek card hai jis par number `a_i` hai, jo negative bhi ho sakta hai. Bachcha `n`, bachche `1` ke bagal me baitha hai. Saare numbers ka jod positive hai.

Jab tak koi card negative hai, coach ye **move** dohraata hai:

- wo koi bhi aisa bachcha chunta hai jiska number `v` negative hai;
- wo dono padosiyon ke number me `v` jodta hai;
- wo us bachche ka apna number `v` se `-v` kar deta hai.

Jaise, padosi `5, -2, 1` isi kram me `3, 2, -1` ban jaate hain.

Ye saabit kiya ja sakta hai ki coach hamesha rukta hai. Isse bhi zyada: wo koi bhi bachche chune, moves ki ginti aur aakhri cards dono same rehte hain.

**Moves ki ginti aur bachchon `1, 2, ..., n` ke aakhri cards batao.**

Function `lastCircle(a)` likho (Python aur C me: `last_circle`) jo moves ki ginti aur aakhri numbers lautaye.
