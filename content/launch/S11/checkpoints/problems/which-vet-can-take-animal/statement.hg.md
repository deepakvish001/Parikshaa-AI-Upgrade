Ek animal hospital me `n` vets hain aur aaj `m` jaanwar operation ke intezaar me hain. Jaanwar `i` ka operation sirf vet `u_i` ya vet `v_i` kar sakta hai. Har vet **zyada se zyada ek** operation karta hai, aur har jaanwar ko zyada se zyada ek vet chahiye.

Ek **plan** in niyamon ke andar kuch jaanwaron ko vets ko deta hai. Plan **best** hai agar koi doosra plan usse zyada jaanwaron ka operation nahi karta.

**Har jaanwar ke liye batao ki kya koi best plan use vet `u_i` ko deta hai, aur kya koi best plan use vet `v_i` ko deta hai.** Dono jawab alag-alag best plans se aa sakte hain.

Function `vetChoices(n, u, v)` likho (Python aur C me: `vet_choices`) jo har jaanwar ke liye do characters ki ek string lautaye: pehla `1` hai agar vet `u_i` possible hai aur `0` agar nahi, doosra `v_i` ke liye wahi batata hai.
