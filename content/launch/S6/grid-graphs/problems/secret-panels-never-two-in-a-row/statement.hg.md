Museum ka floor `n` rows aur `m` columns ka grid hai. `.` floor hai, `#` deewar, `S` start aur `E` exit.

Raat ka guard jaanta hai ki deewaron me chhupe panels hain. Wo kul milaakar zyada se zyada `k` baar **deewar wali tile me** kadam rakh sakta hai. Har baar ghusna gina jaata hai, chahe us tile me pehle bhi gaya ho. Panel patla hai, isliye **wo ek deewar tile se seedha doosri deewar tile me kabhi nahi ja sakta**: deewar ke baad agli tile floor, `S` ya `E` honi chahiye.

Wo ek step me ek tile upar, neeche, left ya right chalta hai. **`S` se `E` tak sabse kam steps batao.** Ho hi na sake to `-1` print karo.

Function `shortestSneak(floor, k)` likho (Python aur C me: `shortest_sneak`) jo ye number lautaye.
