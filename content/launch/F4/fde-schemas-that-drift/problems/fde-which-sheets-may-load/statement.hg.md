Raat ke das baje chaalees sheets intezaar kar rahi hain. Pichhle mahine loader har chhote badlaav par ruk jaata tha, aur jewellery company ka stock do din khada raha. Phir kisi ne checks band kar diye, aur galat weights andar chale gaye. Maalik kehta hai: "Sirf wahi roko jo rokna zaroori hai, baaki mujhe batao, aur agar sab ek hi galti karein to shayad galti **hamari** hai."

**`decide_night(contract, sheets)` likho.** `contract` mein `columns` hain, har ek mein `name`, `type` aur `must` (`true` jab reports ko uski zaroorat hai), aur do limits: `percent` aur `together`. Sheet mein `workshop`, `columns` (har ek mein `name` aur `type`), `rows`, `usual` (uski aam rows ki ginti, naye karkhane ke liye 0) aur `odd` hain, jo ek dict hai, column se un cells ki ginti tak jo type mein nahi baithte.

Har sheet ke reasons nikalo. Reason `[kind, column]` hai, aur wo ya to **stop** hai ya **warning**:

- Ek bhi row nahi: stop `["empty", ""]`, aur is sheet mein aur kuch nahi dekha jaata.
- `usual` ke aadhe se kam rows: stop `["short", ""]`.
- Contract ka column jo sheet mein nahi: `lost`. `must` ho to stop, warna warning.
- Contract ka column jo hai, par jiska type nahi baithta: `type`. `must` ho to stop, warna warning. Type baithta hai jab wahi ho, jab contract `text` kahe, ya jab contract `decimal` kahe aur sheet `whole`.
- Contract ka column jiska type baithta hai par jisme ajeeb cells hain: `odd`. Stop tab jab wo `must` ho **aur** ajeeb cells rows ke `percent` percent se zyada hon; warna warning.
- Column jise contract nahi jaanta: warning `new`.

Jis sheet mein ek bhi stop hai wo **held** hai; baaki har sheet load hoti hai, uski warnings kuch bhi hon. Ek kharab sheet doosri ko kabhi nahi rokti.

Jab wahi stop reason `together` ya zyada sheets mein ho, to wo **hamara** hai: uske liye karkhanon ko phone nahi karte. Sheets phir bhi held rehti hain.

Ek dict return karo:

- `load` aur `held`: karkhane, `sheets` ke kram mein;
- `ours`: aise har stop reason ke liye `[kind, column, count]`, jahan `count` sheets ki ginti hai;
- `call`: `[workshop, reasons]` har us held sheet ke liye jiske stop reasons mein hamare ke alawa bhi kuch hai, `sheets` ke kram mein; sirf wahi reasons, sorted;
- `tell`: har warning ke liye `[kind, column, count]`, saari sheets par gini hui, held wali bhi.

`ours` aur `tell` ko sabse zyada sheets se, phir kind se, phir column se sort karo.
