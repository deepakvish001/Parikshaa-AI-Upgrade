Patna me Sonu ke cyber cafe me log ek purane editor par shaadi ke card aur naukri ke form type karte hain. Isme sirf paanch keys hain, aur text lowercase letters ki ek line hai jo khaali se shuru hoti hai:

- `T c`: text ke ant me letter `c` type karo.
- `D k`: aakhri `k` letters delete karo. Agar text me `k` se kam letters hain, to sab delete karo. Agar text khaali hai, to kuch nahi hota.
- `U`: undo. Sabse naya **edit** jo abhi undo nahi hua, use ulat do. Agar koi nahi hai, to kuch nahi hota.
- `R`: redo. Jo edit sabse haal me undo hua aur abhi redo nahi hua, use phir karo. Agar koi nahi hai, to kuch nahi hota.
- `Q p`: text ka `p`-va letter print karo (1 se ginkar), ya `-` agar text `p` se chhota hai.

**Edit** ek `T` hai, ya ek `D` jisne sach me kuch delete kiya. Edits sabse naya pehle undo hote hain, aur apne undo ke ulte kram me redo hote hain. **Koi bhi naya edit redo list khaali kar deta hai**: `U` aur phir naye `T` ke baad, aane wala `R` kuch nahi karta.

Jaise, `abc` se: `D 2` se `a`, `T x` se `ax`, `U` se `a`, `U` se `abc`, aur `R` se phir `a`.

**Har `Q` ke liye jawab alag line me print karo.**

Paanch functions likho: `typeChar(c)`, `deleteLast(k)`, `undo()`, `redo()` aur `charAt(p)` (Python aur C me: `type_char`, `delete_last`, `undo`, `redo`, `char_at`). 200000 tak keys ho sakti hain, aur ek `D` 60000 se zyada letters delete karke baar-baar undo aur redo ho sakta hai, isliye har function `O(1)` hona chahiye: undo ya redo saare delete hue letters ko nahi hila sakta.
