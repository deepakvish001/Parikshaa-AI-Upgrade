Ek junction par board hai jo sabse late chal rahi trains ke naam dikhata hai. `q` messages hain, kram se:

- `delay t m`: train `t` ki deri me `m` minute aur judte hain. Jo train track nahi ho rahi wo `0` se shuru hoti hai aur track hone lagti hai.
- `arrive t`: train `t` junction pahunch jaati hai aur ab track nahi hoti. Agar wo track nahi thi, to kuch nahi hota.
- `board`: board dikhao.

**Har `board` ke liye sabse zyada total deri wali 3 tracked trains ke numbers do, sabse late pehle. Do trains ki deri barabar ho to chhota train number pehle aata hai.** 3 se kam trains tracked hon to sab do. Koi tracked na ho to `-1` do.

Jo train pahunch chuki hai aur baad me `delay` paati hai, wo phir `0` se shuru hoti hai.

Function `lateBoard(messages)` likho (Python aur C me: `late_board`) jo har `board` ke liye ek list lautaye.
