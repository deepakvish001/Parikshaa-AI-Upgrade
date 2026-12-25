Library ki do files do alag logon ne banayi thi. Loan file kitaab ko `book` kehti hai, rule file use `code` kehti hai. Dono files mein `days` aur `fee` naam ke columns bhi hain, par unka matlab alag hai:

- `loans` mein `loan`, `book`, `days` (kitaab kitne din rakhi) aur `fee` (is loan ke liye jo rupaye de diye) hain.
- `rules` mein `code`, `days` (kitne din free hain) aur `fee` (har extra din ke rupaye) hain. Koi `code` repeat nahi hota.

Loan ka fine (rakhe din − free din) × har din ke rupaye hai, aur `0` agar kitaab free dino se zyaada nahi rakhi. **Due** fine mein se diye hue rupaye ghata kar milta hai.

**Function `fines_due(loans, rules)` likho.** Ek DataFrame return karo jisme columns `loan`, `book`, `due` hain, sirf un loans ke liye jinka `due` `0` se bada hai. Jis loan ki kitaab ka koi rule nahi, use chhod do. Rows `due` ke hisaab se bade se chhote; barabar `due` par `loan` chhote se bade.

Program pehle rows ki ginti print karta hai, phir har row `loan book due`.
