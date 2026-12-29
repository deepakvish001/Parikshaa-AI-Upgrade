Do score lines chuno taaki AI ki galtiyan aur logon ka padhna milakar sabse kam cost kare.

Ek recruitment desk bade scores turant shortlist karta hai, chhote turant mana, aur log sirf beech ke padhte hain. Pichhle mahine logon ne sab padha tha, isliye tumhe pata hai ki sach mein kaun achha tha.

**`choose_lines(resumes, costs, room)` likho.**

- `resumes`: dicts jinme `role`, `score` (0 se 100) aur `good` (`True` ya `False`) hain.
- `costs`: har role ke liye paise mein teen costs ka dict: `missed`, `wasted` aur `read`.
- `room`: log zyada se zyada kitne resumes padh sakte hain.

Do poore numbers `low` aur `high`, jahan `0 ≤ low ≤ high ≤ 101`, resume ka faisla karte hain:

- `score ≥ high`: shortlist. Insaan achha na ho to role ka `wasted` lagta hai.
- `score < low`: mana. Insaan achha ho to role ka `missed` lagta hai.
- baaki sab: ek insaan padhta hai aur sahi faisla karta hai. Role ka `read` hamesha lagta hai.

Jin mein zyada se zyada `room` resumes padhe jaate hain, un mein se **sabse kam total cost** wali do lines dhoondho. Cost barabar ho to sabse kam padhe jaane wale resumes, phir sabse chhota `low`, phir sabse chhota `high` lo.

**Ek dict return karo** jisme `low`, `high`, `cost`, `read` (kitne padhe jaate hain), `missed` (kitne achhe mana hue) aur `wasted` (kitne jo achhe nahi the shortlist hue) hon.
