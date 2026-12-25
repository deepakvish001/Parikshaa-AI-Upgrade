Ek eent thekedaar ke paas `n` yards hain jo `n − 1` sadkon se jude hain, isliye kinhi do yards ke beech theek ek hi raasta hai. Yard `w` ke do numbers hain, `a[w]` aur `h[w]`.

Ek truck me kuch eentein hain. Jab bhi wo kisi yard `w` se guzarta hai, apne trip ke pehle aur aakhri yard ko milakar, do kaam isi kram me hote hain:

1. `a[w]` eentein chadhai jaati hain. Agar `a[w]` negative hai, to `−a[w]` eentein utaari jaati hain, ya truck me kam hon to saari.
2. Agar ab truck me `h[w]` se zyada eentein hain, to extra eentein usi yard me chhod di jaati hain.

Tumhe `q` operations kram se milte hain:

- `1 w x y`: ab se `a[w] = x` aur `h[w] = y`.
- `2 u v t`: ek truck yard `u` se yard `v` tak jaata hai. **Batao ki wo kam se kam kitni eentein lekar chale taaki yard `v` ke baad uske paas kam se kam `t` eentein hon.** Koi bhi shuruaati ginti kaam na kare to jawab `-1` hai.

Function `answerTrips(n, a, h, roads, ops)` likho (Python aur C me: `answer_trips`) jo type 2 operations ke jawab usi kram me lautaye.
