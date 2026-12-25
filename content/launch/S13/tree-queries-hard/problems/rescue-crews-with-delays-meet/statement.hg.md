Ek mine me `n` caves hain. Cave `1` mine ke muh par hai, aur baaki har cave kisi purani cave se khodi gayi hai, dono ke beech ek tunnel hai. Rescue crew ek tunnel theek 1 minute me paar karti hai.

Crew `i` cave `i` me rukti hai. Use ready hone me `a_i` minutes lagte hain, aur uske baad hi wo chalna shuru kar sakti hai. Jis crew ko chalna nahi hai, wo `a_i` minutes baad apni jagah par taiyaar hai.

`q` cheezein ek ke baad ek hoti hain:

- `1 i y`: ab se crew `i` ko ready hone me `y` minutes lagte hain.
- `2 l r`: ek alarm crews `l, l + 1, ..., r` ko bulata hai. Minute 0 par ye sab ready hona shuru karti hain. Unhe mine ki ek cave me milna hai. Chief **koi bhi** cave chun sakta hai, aisi crew ki bhi jise bulaya nahi gaya.

**Har alarm ke liye sabse chhota minute batao jab bulayi gayi saari crews ek cave me saath ho sakti hain.** Alarm se kuch nahi badalta: alarm ke baad har crew apni cave me wapas hoti hai.

Function `earliestMeeting(n, p, a, ops)` likho (Python aur C me: `earliest_meeting`) jo answers order me lautaye.
