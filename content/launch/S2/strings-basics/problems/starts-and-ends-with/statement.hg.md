Gyan Jyoti School ke Hindi period me Iyer ma'am **Aage-Peeche** naam ka game khelti hain. Wo board par ek word `w` likhti hain aur ek card dikhati hain jis par letters ka ek tukda `p` hai. Class ko batana hai ki tukda kahan baitha hai:

- `BOTH` agar `w`, `p` se **shuru hota hai** aur `p` par **khatam bhi hota hai**;
- `START` agar `w`, `p` se shuru hota hai par us par khatam nahi hota;
- `END` agar `w`, `p` par khatam hota hai par usse shuru nahi hota;
- `NONE` agar dono me se kuch bhi sach nahi.

"`p` se shuru hota hai" ka matlab: `w` ke pehle `|p|` characters theek `p` hain. "`p` par khatam hota hai" ka matlab: `w` ke aakhri `|p|` characters theek `p` hain.

Tumhe `t` rounds milte hain. **Har pair `w p` ke liye `BOTH`, `START`, `END` ya `NONE` print karo.**

Do functions likho:

- `startsWith(w, p)` true lautaye agar `w`, `p` se shuru hota hai;
- `endsWith(w, p)` true lautaye agar `w`, `p` par khatam hota hai.

Inke aas-paas ka program pairs padhta hai aur har pair ka shabd print karta hai.

Tukda **word se lamba** bhi ho sakta hai. Tab wo kisi bhi end par fit nahi ho sakta, aur jawab `NONE` hai. Agar `p` poora word `w` hi hai, to jawab `BOTH` hai.
