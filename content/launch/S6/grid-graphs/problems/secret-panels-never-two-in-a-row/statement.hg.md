**`S` se `E` tak sabse kam steps batao.** Ho hi na sake to `-1` print karo.

- Floor `n` rows aur `m` columns ka grid hai. `.` floor, `#` deewar, `S` start aur `E` exit.
- Ek step me ek tile upar, neeche, left ya right.
- Kul milaakar zyada se zyada `k` baar **deewar wali tile me** kadam rakh sakte ho. Har baar ghusna gina jaata hai, chahe us tile me pehle bhi gaye ho.
- **Ek deewar tile se seedha doosri deewar tile me kabhi nahi ja sakte**: deewar ke baad agli tile floor, `S` ya `E` honi chahiye.

`shortestSneak(floor, k)` likho (Python aur C me: `shortest_sneak`) jo ye number lautaye.
