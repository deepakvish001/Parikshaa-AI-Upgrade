Shaadi ke season me Noor ki dukaan par `n` din tak har din ek order aata hai. Order `i` ke teen numbers hain: `pay_i`, `penalty_i` aur `rest_i`.

Agar din `i` par Noor **free** hai, to wo chunti hai:
- **Accept:** wo `pay_i` kamati hai, aur agle `rest_i` din busy rehti hai.
- **Refuse:** customer naraz hota hai, aur wo `penalty_i` gawati hai.

Jo order uske busy rehte aate hain wo chupchaap chale jaate hain: na pay, na penalty.

**Sabse bada aakhri balance batao** (saari pay minus saari penalty). Ye negative bhi ho sakta hai.

Function `bestBalance(pay, penalty, rest)` likho (Python aur C me: `best_balance`) jo ye lautaye.
