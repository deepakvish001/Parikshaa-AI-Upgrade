Mall `R` rows aur `C` columns ka hai: `S` start, `E` exit, `#` wall, `.` khaali floor. Letters `a` se `d` floor switches hain aur `A` se `D` gates. **`S` se `E` tak sabse kam steps batao, ya -1 agar exit tak pahunch nahi sakte.**

- Shuru me har gate band hai.
- **Har baar** jab tum switch `a` par kadam rakhte ho, saare gate `A` palat jaate hain: band khulta hai aur khula band hota hai. `b` aur `B`, aur baaki ke liye bhi yahi.
- Band gate me nahi ja sakte.
- Ek step upar, neeche, left ya right hai; ek jagah rukna allowed nahi.

Function `fewestSteps(mall)` likho (Python aur C me: `fewest_steps`).
