Ek phone me `k` apps hain, number `1` se `k`. Home screen ka ek badge batata hai ki kitne notifications unread hain. Shuru me koi notification nahi hai aur koi app muted nahi hai.

Teen cheezein ho sakti hain:

- `P a`: app `a` par 1 naya notification aata hai, muted ho tab bhi.
- `R a`: tum app `a` kholte ho, to uske saare notifications read ho jaate hain.
- `M a`: tum app `a` ka mute switch palatte ho (off se on, ya on se off).

Badge sirf un apps ke unread notifications ginta hai jo **muted nahi** hain. Muted app apne unread sambhaal kar rakhta hai, aur unmute karne par wo phir gine jaate hain.

**Har event ke baad badge ka number batao.** Function `badgeTotals(k, kind, app)` likho (Python aur C me: `badge_totals`) jo ye numbers lautaye.
