Ek university library ki `n` kitabein loan par hain, number `1` se `n`. Kitab `i` ke `days[i]` din bache hain. Jab kisi loan ke bache din `0` ya usse kam ho jaate hain, to wo loan **late** ho jaata hai.

Events ek ek karke hote hain:

- `1 l r d`: kitab `l` se `r` tak ke har us loan se `d` din ghata do jo abhi late nahi hai. Is event me jo loan late banta hai, system uska ek notice bhejta hai. Late loan dobara kabhi nahi gina jaata.
- `2 i d`: kitab `i` wapas aati hai aur `d` din ke saath dobara issue hoti hai. Ab wo late nahi hai, pehle chahe jo thi.

**Har type `1` event ke liye batao ki kitne notice bheje gaye.**

Function `overdueNotices(n, days, events)` likho (Python aur C me: `overdue_notices`) jo ye counts usi order me lautaye.
