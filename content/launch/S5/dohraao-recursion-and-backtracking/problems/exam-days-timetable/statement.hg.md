Arora sir Kota me ek coaching institute chalate hain. Har mahine `k` dinon ka ek **test week** hota hai, `1` se `k` tak numbered. Is mahine `n` test papers hain, `1` se `n` tak numbered, aur har paper **theek ek** din hona chahiye.

Do niyam timetable ko mushkil banate hain:

- **Free din.** Bada hall har paper ke liye har din free nahi hai (kuch din wo doosre batches ke liye booked hai). Har paper ke liye tumhe un dinon ki list milti hai jin par wo ho sakta hai.
- **Clashes.** Kuch papers ke jode students ka ek hi batch likhta hai. Clash karne wale do papers ek hi din **nahi** ho sakte. Jo papers clash nahi karte wo ek din share kar sakte hain; ek din me papers ki koi seema nahi.

Arora sir ne free din aur clashes aise rakhe hain ki **theek ek** timetable dono niyam maanta hai.

**Wo timetable print karo: har paper ke liye wo din jis par wo hota hai.**

Ek function `planDays(allowed)` likho (Python aur C me: `plan_days`) jo har paper ka din dhoondhe. Code me `allowed[v]` paper `v` ke free dinon ka set hai, bits ke roop me (din `d` free ho to bit `d - 1` on hai).

120 tak papers aur 4 din ho sakte hain, to har paper ko ek free din dene ke `4^120` tak tareeke hain. Tests me aise timetables bhi hain jahan ek laaparwah search shuru me galti karti hai aur use sirf bilkul aakhir me pata chalta hai.
