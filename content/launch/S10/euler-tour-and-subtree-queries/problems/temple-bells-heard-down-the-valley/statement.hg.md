Har village ke liye gino ki wahan kitni ghantiyan sunai deti hain.

- `n` villages ka tree hai, village `1` upar. Har doosra village `v` `parent[v]` ke neeche `len[v]` metre lambe raaste se juda hai.
- Village `v` ki ghanti ki awaaz **sirf neeche** jaati hai: wo `v` me aur `v` ke neeche ke har us village me sunai deti hai jiski raaste ki doori `v` se zyada se zyada `reach[v]` metre ho.
- Bina ghanti wale village ka `reach[v] = -1` hai.

**Har village ke liye batao ki wahan kitni ghantiyan sunai deti hain.**

Function `bellsHeard(n, parent, len, reach)` likho (Python aur C me: `bells_heard`) jo `n` counts lautaye.
