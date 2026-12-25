Ek pahadi ilake me `n` gaon hain. Gaon `1` sabse upar hai. Baaki har gaon `v` se ek raasta uske upar wale gaon `parent[v]` tak jaata hai, to gaon ek tree banate hain. Gaon `u`, `v` ke **neeche** hai agar `u` se upar jaate hue `v` aata hai; `v` khud bhi gina jaata hai.

Har gaon me ek jhanda hai jiski choti `h[v]` unchai par hai. Ek mehmaan gaon `v` me khada hokar neeche dekhta hai. **`v` ke neeche ke gaon `u` ka jhanda tab dikhta hai jab wo `v` se `u` tak ke raaste ke har jhande se strictly ooncha ho** (`v` ka jhanda gina jaata hai, `u` ka apna nahi). Isliye mehmaan ko apne gaon ka jhanda hamesha dikhta hai.

**Har gaon `v` ke liye batao ki `v` par khade mehmaan ko kitne jhande dikhte hain.**

Function `seenFlags(n, parent, h)` likho (Python aur C me: `seen_flags`) jo `n` counts lautaye.
