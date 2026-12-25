Ek pahadi zile me `n` gaon aur `n - 1` sadkein hain. Gaon `1` zile ka town hai. Baaki har gaon `v` se ek sadak uske **upar wale gaon** `parent[v]` tak jaati hai, aur in sadkon par upar chalte jao to hamesha town aata hai.

Barsaat ke din landslide kuch sadkein tod deti hai. Us din ki report me `k` gaon likhe hain: har likhe gaon `v` ke liye `v` se `parent[v]` wali sadak tooti hai. Aisi `q` reports hain, `q` alag dino ke liye. Har din se pehle saari sadkein theek ho chuki hoti hain.

**Har din ke liye batao ki kitne gaon abhi bhi town tak pahunch sakte hain** (town khud bhi gina jaata hai).

Function `linkedCounts(n, parent, queries)` likho (Python aur C me: `linked_counts`) jo har din ke liye ek number lautaye.
