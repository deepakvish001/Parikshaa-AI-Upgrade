**Function `followUps(start, gap, count)` likho** jo `count` strings `YYYY-MM-DD` ka array return kare: date `start` (isi form mein) wali pehli visit ke baad ki follow-up visits. Visit number `i` (`1` se `count` tak) us month mein padti hai jo `start` ke month se `gap * i` mahine baad hai. Uska din aise chunte hain:

- agar `start` apne month ka **aakhri din** hai, to visit apne month ke aakhri din hoti hai;
- warna uska din number `start` jaisa hi hota hai; month chhota pade to us month ka aakhri din.

Saari dates **UTC** ki calendar dates hain: jawab machine ke time zone par nirbhar nahi hona chahiye. Leap year ka usual rule hai (2000 leap hai, 1900 nahi).
