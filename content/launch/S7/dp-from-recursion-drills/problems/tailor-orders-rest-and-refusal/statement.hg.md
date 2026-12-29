`n` dino me kaunse order lo ki aakhri balance sabse bada ho.

- Har din ek order aata hai. Order `i` ke `pay_i`, `penalty_i` aur `rest_i`.
- Din `i` par free ho to **accept** karo: `pay_i` kamao, aur agle `rest_i` din busy.
- Ya **refuse** karo: `penalty_i` gawao.
- Busy rehte aaye order chale jaate hain: na pay, na penalty.

**Sabse bada aakhri balance lautao** (saari pay minus saari penalty). Negative bhi ho sakta hai.

Function `bestBalance(pay, penalty, rest)` likho (Python aur C me: `best_balance`) jo ye lautaye.
