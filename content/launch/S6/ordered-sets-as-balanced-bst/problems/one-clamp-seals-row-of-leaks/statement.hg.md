Ek lambe pipe par `q` events handle karo: leaks hote hain, aur clamps unhe band karte hain.

Point matlab pump se doori (metres me). Shuru me koi leak nahi.

- `leak x`: point `x` par leak khulta hai. Agar wahan pehle se khula hai to kuch nahi badalta.
- `clamp x w`: plumber `x` se pump se door ki taraf chalta hai. **`x` par ya uske baad wale pehle khule leak** par, point `p`, wo ek clamp lagata hai jo `p` se `p + w` tak (dono shamil) dhakta hai. Uske neeche ke saare khule leaks band ho jaate hain.

Band hua point baad me dobara leak kar sakta hai.

**Har `clamp` ke liye point `p` aur band hue leaks ki ginti batao. Agar `x` par ya uske baad koi khula leak nahi, to `-1` aur `0` do.**

Function `fixLeaks(events)` likho (Python aur C me: `fix_leaks`) jo har clamp ke liye ek pair lautaye.
