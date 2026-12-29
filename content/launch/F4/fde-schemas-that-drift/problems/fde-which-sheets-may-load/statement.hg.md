Tay karo ki aaj raat kaunsi sheets load hongi aur kaunsi held rahengi, aur wajah batao.

Chaalees karkhane ek jewellery company ko sheets bhejte hain. Maalik kehta hai: "Sirf wahi roko jo rokna zaroori hai, baaki mujhe batao, aur agar sab ek hi galti karein to shayad galti **hamari** hai."

**`decide_night(contract, sheets)` likho.**

- `contract` mein `columns` hain, har ek mein `name`, `type` aur `must` (`true` jab reports ko uski zaroorat hai), aur do limits, `percent` aur `together`.
- Sheet mein `workshop`, `columns` (har ek mein `name` aur `type`), `rows`, `usual` (aam rows ki ginti, naye karkhane ke liye 0) aur `odd` hain, ek dict, column se un cells ki ginti tak jo type mein nahi baithte.

Reason `[kind, column]` hai, **stop** ya **warning**:

- Ek bhi row nahi: stop `["empty", ""]`, aur koi reason nahi.
- `usual` ke aadhe se kam rows: stop `["short", ""]`.
- `lost`: contract ka column sheet mein nahi. `must` ho to stop, warna warning.
- `type`: column hai, par type nahi baithta. `must` ho to stop, warna warning. Type baithta hai jab wahi ho, jab contract `text` kahe, ya jab contract `decimal` kahe aur sheet `whole`.
- `odd`: type baithta hai, par ajeeb cells hain. Stop tab jab `must` ho **aur** wo rows ke `percent` percent se zyada hon; warna warning.
- `new`: column contract mein nahi. Warning.

Jis sheet mein stop hai wo **held** hai; baaki har sheet load hoti hai. Jo stop reason `together` ya zyada sheets mein ho wo **hamara** hai: sheets phir bhi held hain, par karkhanon ko phone nahi karte.

**Ek dict return karo:**

- `load` aur `held`: karkhane, `sheets` ke kram mein;
- `ours`: aise har reason ke liye `[kind, column, count]`, `count` sheets ki ginti hai;
- `call`: `[workshop, reasons]` har us held sheet ke liye jiske kuch stop reasons hamare nahi, `sheets` ke kram mein; sirf wahi reasons, sorted;
- `tell`: har warning ke liye `[kind, column, count]`, saari sheets par gini hui, held wali bhi.

`ours` aur `tell` ko sabse zyada sheets, phir kind, phir column se sort karo.
