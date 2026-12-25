Ek market me `n` stalls hain. Stall `i` ko har crate par `a[i]` rupaye milte hain; negative number ka matlab us stall ko har crate par nuksaan hota hai.

`m` orders hain, aur `m ≤ n`. Order `j` kisi ek stall ka stock `b[j]` crates se badalta hai. Positive `b[j]` stall par crates bhejta hai, negative `b[j]` crates wapas le leta hai. Order `j` stall `i` ko dene par din ke total me `a[i] · b[j]` rupaye judte hain.

**Har order kisi stall ko jaana chahiye, aur koi stall do orders nahi le sakta. Din ka sabse bada aur sabse chhota possible total batao.** Bina order wale stalls kuch nahi jodte.

Function `bestAndWorst(n, m, a, b)` likho (Python aur C me: `best_and_worst`) jo dono totals lautaye.
