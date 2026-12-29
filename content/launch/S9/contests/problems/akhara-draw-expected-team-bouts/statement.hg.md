Ek knockout me `N = 2^n` wrestlers hain, rank `1` se `N`, aur ek team ke paas rank `l` se `r` tak ke saare wrestlers hain. **Team ke wrestlers jitni bouts ladte hain, sabko jodkar, uski expected ginti batao.**

- Bout me chhoti rank number wala wrestler hamesha jeetta hai.
- Wrestlers `N` spots par random order me rakhe jaate hain, har order barabar chance wala. Spot 1 spot 2 se ladta hai, spot 3 spot 4 se, aur aage aise hi.
- Winners usi order me rehte hain aur phir usi tarah jodiyan banti hain, jab tak ek champion bache. Haarne wala bahar.
- Team ke hi do wrestlers ki bout do baar gini jaati hai, dono ke liye ek ek.

Jawab fraction `P/Q` hai; `P · Q^(-1)` modulo `998244353` do.

Tumhe `q` jodiyan `l`, `r` milti hain. Function `expectedBouts(n, q, l, r)` likho (Python aur C me: `expected_bouts`) jo **`q` jawab lautaye**. C me unhe `out` me likho.
