Do tables se wo library loans nikaalo jinka late fine abhi baaki hai. Dono me column names alag hain.

- `loans` me `loan`, `book`, `days` (kitaab kitne din rakhi) aur `fee` (is loan ke liye jo rupaye de diye) hain.
- `rules` me `code` (kitaab, `book` wali hi values), `days` (kitne din free hain) aur `fee` (har extra din ke rupaye) hain. Koi `code` repeat nahi hota.

Loan ka fine (rakhe din − free din) × har din ke rupaye hai, aur `0` agar kitaab free dino se zyada nahi rakhi. **Due** fine me se diye hue rupaye ghata kar milta hai.

**Function `fines_due(loans, rules)` likho.** **Ek DataFrame return karo** jisme columns `loan`, `book`, `due` hain, sirf un loans ke liye jinka `due` `0` se bada hai. Jis loan ki kitaab ka koi rule nahi, use chhod do. Rows `due` ke hisaab se bade se chhote; barabar `due` par `loan` chhote se bade.

Program pehle rows ki ginti print karta hai, phir har row `loan book due`.
