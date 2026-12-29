**Rehearse karne wale events aise chuno ki pakka milne wala score sabse bada ho.** Wo score print karo.

- `n` events hain, aur tumhari crew sab me utarti hai.
- Event `i` me tum **bina rehearsal** jaakar `bold[i]` points ka daav lagao, ya use **rehearse** karke `sure[i]` points pakke lo, jahan `sure[i] ≤ bold[i]`.
- Tum **zyada se zyada `m` events** rehearse kar sakte ho.
- Baad me judges tumhare **bina rehearsal wale events me se zyada se zyada `k`** disqualify kar sakte hain, jinke points 0 ho jaate hain.
- Judges ko tumhari choice pata hai aur wo jitna ho sake utna chheente hain.

Function `safeScore(m, k, bold, sure)` likho (Python aur C me: `safe_score`).
