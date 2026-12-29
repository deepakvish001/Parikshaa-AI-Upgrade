`n` case files ek shelf par stamp lagne ke kram me rakhi hain. File `i` ki claim value `v_i` hai aur pages `p_i` hain.

Teen files `i < j < k` (shelf par positions) **escalation chain** hain agar ye dono baatein sach hon:

- claim value strictly badhti hai: `v_i < v_j < v_k`;
- pages kabhi ghatte nahi: `p_i ≤ p_j ≤ p_k`.

**Escalation chains gino.** Teeno files ka saath-saath hona zaroori nahi.

Function `countChains(v, p)` likho (Python aur C me: `count_chains`) jo ye ginti lautaye.
