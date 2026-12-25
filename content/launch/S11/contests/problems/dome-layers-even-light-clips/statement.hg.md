Ek planetarium show `n` minute chalta hai, minute `1` se `n` tak numbered. Dome me `m` light layers hain. Layer `i` minute `left[i]` se `right[i]` tak (dono ends shaamil) har minute me on rehti hai, aur baaki saare minutes me off. Do layers ke times bilkul same ho sakte hain. Phir bhi wo do alag layers hain.

**Clip** matlab lagataar minutes `l, l+1, ..., r` ka block. Editor kisi clip ko **restful** kehta hai agar **har layer** us clip ke andar **even** minutes tak on rehti hai. Zero bhi even hai.

**Restful clips gino.**

Function `restfulClips(n, left, right)` likho (Python aur C me: `restful_clips`) jo ye ginti lautaye.
