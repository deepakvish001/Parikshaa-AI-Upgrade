Ek cleaning robot `R` rows aur `C` columns ke floor par kaam karta hai. `#` wall hai, `.` khaali floor hai, `*` switch pad hai aur `S` start hai (khaali floor). Robot `S` se shuru karta hai, muh east ki taraf, aur uska **turn switch** right par set hai.

Har second wo theek ek kaam karta hai:

- Agar uski direction me agla cell wall hai ya floor ke bahar hai, to wo move nahi karta. Switch jis side dikhata hai us side 90 degrees ghoomta hai, aur phir switch flip ho jata hai (right se left, left se right). Ye ek **turn** hai.
- Warna wo ek cell aage badhta hai. Agar jis cell me wo aaya wo pad `*` hai, to switch flip ho jata hai.

**Batao theek `t` seconds baad robot kahan hai, muh kis taraf hai, aur usne kitne turns liye.**

Function `robotReport(grid, t)` likho (Python aur C me: `robot_report`). Rows aur columns 1 se gine jaate hain. Direction `N`, `E`, `S` ya `W` hai.
