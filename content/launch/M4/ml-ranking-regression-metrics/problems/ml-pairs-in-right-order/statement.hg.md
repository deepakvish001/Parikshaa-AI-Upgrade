Gino ki model ke scores ek hi search ki do cheezon ko kitni baar sahi order mein rakhte hain.

**Pair** do alag rows hain jinka **search number same** ho aur **grades alag** (bada grade behtar); pair ke andar order se farak nahi. Pair

- **right** hai agar bade grade ka score bada ho;
- **tied** agar dono scores barabar hon;
- warna **wrong**.

Alag searches ki, ya barabar grades wali rows kabhi pair nahi banti. Tied pair aadha gina jaata hai:

$$\text{share} = \frac{\text{right} + \frac{1}{2} \cdot \text{tied}}{\text{pairs}}$$

**`pair_order(search, grades, scores)` likho.** Teeno `n` lambai ke 1-D integer arrays hain, har row ki ek value. Ek search ki rows array mein **kahin bhi** ho sakti hain, doosri searches ke saath mili hui. **Chaar values return karo:** right pairs, tied pairs, saare pairs, aur share. Koi pair na ho to share `-1.0`. Inputs mat badalna.

`n` 70000 tak ho to do arab se zyada pairs ho sakte hain, isliye har pair dekhna bahut slow hai.
