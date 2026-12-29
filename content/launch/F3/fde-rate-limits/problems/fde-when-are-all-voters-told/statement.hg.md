Kuch bhejne se pehle hi pata karo ki bulk send ki aakhri call kab jaayegi.

Ek election officer ko 80,000 voters ko batana hai ki unka booth badal gaya, aur matdaan paas hai. Wo poochte hain ki aakhri voter ko kab pata chalega.

**`last_call(plan)` likho.** `plan` ek dict hai jisme ye hain:

- `voters`: kitne voters ko batana hai;
- `per_call`: ek call mein zyada se zyada voters;
- `per_minute`, `per_day`: ek minute aur ek din mein zyada se zyada calls. Din ki ginti aadhi raat ko phir se shuru hoti hai;
- `opens`, `closes`: texts har din ke sirf minute `opens`, `opens + 1`, …, `closes - 1` mein ja sakte hain;
- `start`: day 1 ka wo minute jab script shuru hoti hai. Ye `opens` se pehle ya `closes` ke baad bhi ho sakta hai.

Minute aadhi raat se gine jaate hain, isliye `540` matlab 09:00. Jis minute mein texts ja sakte hain, usme script utni calls karti hai jitni baaki hain aur allowed hain.

**Ek dict return karo:**

- `"calls"`: kul kitni calls chahiye;
- `"day"`: aakhri call ka din, pehle din ke liye `1`;
- `"clock"`: aakhri call ka minute `"HH:MM"` mein, jaise `"09:07"`.
