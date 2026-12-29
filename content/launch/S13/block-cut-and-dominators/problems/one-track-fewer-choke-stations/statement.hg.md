**Zyada se zyada ek naya track banne ke baad metro ka sabse chhota risk nikaalo.**

- `n` stations aur `m` two-way tracks hain. Har station se har doosre station tak pahunch sakte hain.
- Station `i` din me `w[i]` sau passengers sambhalta hai.
- Station **choke station** hai agar sirf use band karne par (uske saare tracks ke saath) koi do doosre stations ke beech koi route na bache.
- Metro ka **risk** uske saare choke stations ke `w[i]` ka sum hai.
- Naya two-way track kisi bhi do alag stations ko jod sakta hai, aur beech me kisi station par nahi rukta.

Function `leastRisk(n, w, links)` likho (Python aur C me: `least_risk`) jo ye risk lautaye.
