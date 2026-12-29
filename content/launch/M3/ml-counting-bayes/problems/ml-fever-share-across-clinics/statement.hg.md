Clinics ke patient counts aur fever rates se overall rate aur har clinic ka fevers me share nikaalo.

Clinic $i$ ne $w_i$ patients dekhe, unme $r_i$ share ko bukhaar. $w_i$ counts hain aur unka jod 1 **nahi** hota. Ek patient card nikaala jaata hai, sab barabar chance. Nikaalo:

1. **overall rate**: card bukhaar wale patient ka hone ka chance;
2. har clinic ka **fevers me share**: bukhaar diya ho to card clinic $i$ ka hone ka chance.

**`fever_shares(patients, rates)` likho.** `patients` $w_i$ ka 1-D integer array; `rates` 0 se 1 tak $r_i$ ka 1-D float array.

**Overall rate aur clinic order me `n` shares ka 1-D float array return karo.**

- 0 patients wale clinic ka share 0; kam se kam ek clinic me patient hai.
- **Kisi** patient ko bukhaar na ho to rate 0 aur har share `0.0`.

Inputs ko mat badalna. $w_i r_i$ poora number hona zaroori nahi (rates rounded hain); jaisa hai use karo. Aas paas ka program cases padhta hai aur results print karta hai.
