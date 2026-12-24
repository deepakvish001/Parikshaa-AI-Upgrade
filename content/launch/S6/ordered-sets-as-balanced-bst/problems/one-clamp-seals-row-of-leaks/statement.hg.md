Sheher ek lambi water main par nazar rakhta hai. Us par kisi point ka naam pump se uski doori (metres me) hai. Shuru me koi leak pata nahi hai. Phir `q` cheezein hoti hain:

- `leak x`: point `x` par leak report hota hai. Agar wahan pehle se leak khula hai to kuch nahi badalta.
- `clamp x w`: plumber point `x` se pump se door ki taraf chalta hai. **`x` par ya uske baad wale pehle khule leak** par, maan lo point `p`, wo ek clamp lagata hai jo `p` se `p + w` tak (dono shamil) har point dhakta hai. Clamp ke neeche aane wale saare khule leaks band ho jaate hain.

Band hua point baad me dobara leak kar sakta hai.

**Har `clamp` ke liye wo point `p` batao jahan clamp laga, aur usne kitne leaks band kiye. Agar `x` par ya uske baad koi khula leak nahi hai, to `-1` aur `0` do.**

Function `fixLeaks(events)` likho (Python aur C me: `fix_leaks`) jo har clamp ke liye ek pair lautaye.
