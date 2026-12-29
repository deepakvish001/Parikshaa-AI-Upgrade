Ek raaste me `n` kilometre hain, numbers `1` se `n`, aur `q` orders guards ko ranges dete hain. Har order ke baad pieces ki ginti aur us order wale guard ke kilometre batao.

- Shuru me kisi kilometre ka koi guard nahi.
- Order `l r g`: ab se `l` se `r` tak (dono shamil) har kilometre guard `g` dekhega. Jiske paas wo pehle the, uske haath se chale jaate hain.
- **Piece** ek saath lage kilometres ka sabse lamba tukda hai jinka guard ek hi ho. Bina guard wala sabse lamba tukda bhi ek piece hai. Isliye ek guard ke padosi tukde ek piece hain, chahe alag orders se aaye hon.

**Har order ke baad poore raaste par pieces ki ginti batao, aur ye bhi ki guard `g` ab kul kitne kilometre dekhta hai.**

Function `guardPath(n, orders)` likho (Python aur C me: `guard_path`) jo har order ke liye ek pair lautaye.
