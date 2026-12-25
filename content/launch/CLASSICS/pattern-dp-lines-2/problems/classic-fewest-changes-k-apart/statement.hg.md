Ek railway yard `k` routes par maalgaadiyan bhejta hai, ek tay rotation me ek ke baad ek: trip `1` route 1 par, trip `2` route 2 par, ..., trip `k` route `k` par, trip `k+1` phir route 1 par, aur aise hi aage. Register me `n` entries hain, jahan `a[i]` trip `i` ka load hai.

Station master kehta hai ki ek route par load kabhi ghat nahi sakta: **har `i > k` ke liye `a[i]` kam se kam `a[i-k]` hona chahiye**. Tum kisi bhi entry ko apni marzi ke kisi bhi poore number se badal sakte ho.

**Sabse kam kitni entries badalni padengi taaki poora register niyam maane, wo batao.**

Function `fewestChanges(k, a)` likho (Python aur C me: `fewest_changes`) jo ye ginti lautaye.
