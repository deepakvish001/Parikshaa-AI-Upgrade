**`tidy_marks(answer, count)` likho: model ke jawab se nakli source marks hatao aur baaki ko 1 se number do.**

University ka helper `count` sources bhejta hai, numbers 1 se, aur model `[2]` jaise marks likhta hai. Ek jawab `[9]` dikha raha tha, jo bheja hi nahi gaya tha.

- **Mark** matlab ek `[`, phir ek ya zyada poore numbers jinke beech comma ho, phir `]`. Numbers ke aas paas spaces ho sakte hain. `[3]`, `[1,4]` aur `[ 2, 3 ]` marks hain; `[see rule 4]` aur `[]` aam text hain.
- Mark ka number **asli** hai agar wo 1 se `count` tak hai.

Niyam:

1. Asli numbers 1, 2, 3, … bante hain, pehli baar aane ke kram mein. Ek source ka naya number wahi rehta hai.
2. Mark mein sirf asli numbers rehte hain, naye number ke saath, apne kram mein, har ek ek baar: `[1, 3]`, yaani comma aur ek space.
3. Bina asli number wala mark hat jaata hai, theek uske pehle ke spaces ke saath.
4. Baaki text waisa hi rehta hai.

**Dict return karo:** `answer`, naya text; `sources`, purane numbers unke naye numbers ke kram mein; `unreal`, marks ke wo numbers jo asli nahi, har ek ek baar, chhota pehle.
