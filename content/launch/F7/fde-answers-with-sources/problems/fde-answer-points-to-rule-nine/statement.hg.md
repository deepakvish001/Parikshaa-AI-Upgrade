Sarvodaya University ka helper model ko number wale sources bhejta hai, aur model jawab mein `[2]` jaise marks likhta hai. Ek parent ne shikayat ki: jawab `[9]` dikha raha tha, par sirf 4 sources bheje gaye the. Page par jawab ke neeche sources 2 aur 4 the, aur log poochhte the ki 1 aur 3 kahan hain.

**`tidy_marks(answer, count)` likho.** `count` batata hai kitne sources bheje gaye; unke numbers 1 se shuru hote hain.

**Mark** matlab ek `[`, phir ek ya zyada poore numbers jinke beech comma ho, phir `]`. Numbers ke aas paas spaces ho sakte hain: `[3]`, `[1,4]` aur `[ 2, 3 ]` marks hain. `[see rule 4]` aur `[]` aam text hain.

Mark ka number **asli** hai agar wo 1 se `count` tak hai. Jawab dobara likho:

- Asli numbers ko naye numbers 1, 2, 3, … milte hain, us kram mein jisme wo jawab mein pehli baar aate hain. Ek source ka naya number hamesha wahi rehta hai.
- Har mark mein sirf uske asli numbers, naye numbers ban kar, apne kram mein, har ek ek baar: `[1, 3]`, yaani comma aur ek space.
- Jis mark mein koi asli number nahi, wo hat jaata hai, theek uske pehle ke spaces ke saath.
- Baaki saara text waisa hi rehta hai.

Dict return karo: `answer`, naya text; `sources`, purane numbers unke naye numbers ke kram mein; `unreal`, marks ke wo numbers jo asli nahi hain, har ek ek baar, chhota pehle.
