Ek show `n` minute chalta hai, minute `1` se `n` tak numbered, aur usme `m` light layers hain. **Restful clips gino.**

- Layer `i` minute `left[i]` se `right[i]` tak (dono ends shaamil) har minute me on rehti hai, aur baaki me off.
- Do layers ke times bilkul same ho sakte hain; phir bhi wo do alag layers hain.
- **Clip** matlab lagataar minutes `l, l+1, ..., r` ka block.
- Clip **restful** hai agar **har layer** us ke andar **even** minutes tak on rehti hai. Zero bhi even hai.

Function `restfulClips(n, left, right)` likho (Python aur C me: `restful_clips`) jo ye ginti lautaye.
