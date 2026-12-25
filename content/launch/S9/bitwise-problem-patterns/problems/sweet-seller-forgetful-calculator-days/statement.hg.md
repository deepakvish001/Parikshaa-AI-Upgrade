Mele me ek mithai wale ne `n` dinon me har din kitne boxes beche, ye likha hai: `a[1], a[2], ..., a[n]`.

Uska beta lagataar dinon ke ek hisse ko ek khilona calculator se jodta hai jo har carry bhool jaata hai, to wo numbers ka **bitwise XOR** deta hai. Mithai wala unhi dinon ko theek se jodta hai aur unka **sum** nikaalta hai. Ek ya zyada lagataar dinon ka hissa **trusted** kehlata hai agar

`sum - XOR ≤ k`, jahan dono us hisse ke dinon par liye jaate hain.

**Trusted hisse gino.** Jin hisson ka pehla ya aakhri din alag hai wo alag hisse hain, chahe unme numbers same hon.

Function `trustedStretches(n, k, a)` likho (Python aur C me: `trusted_stretches`) jo ye ginti lautaye.
