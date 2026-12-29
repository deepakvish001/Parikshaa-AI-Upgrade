Har `board` message par sabse zyada total deri wali 3 tracked trains batao.

`q` messages hain, kram se:

- `delay t m`: train `t` ki deri me `m` minute aur judte hain. Jo train track nahi ho rahi wo `0` se shuru hoti hai aur track hone lagti hai.
- `arrive t`: train `t` pahunch jaati hai aur ab track nahi hoti. Track nahi thi to kuch nahi hota.
- `board`: board dikhao.

**Har `board` ke liye sabse zyada total deri wali 3 tracked trains ke numbers do, sabse late pehle. Deri barabar ho to chhota train number pehle.** 3 se kam tracked hon to sab do. Koi na ho to `-1`.

Jo train pahunch chuki hai aur baad me `delay` paati hai, wo phir `0` se shuru hoti hai.

Function `lateBoard(messages)` likho (Python aur C me: `late_board`) jo har `board` ke liye ek list lautaye.
