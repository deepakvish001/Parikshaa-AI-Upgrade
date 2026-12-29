Ek robot `R` rows aur `C` columns par chalta hai: `#` wall, `.` khaali, `*` switch pad, `S` start (khaali). Wo `S` se muh east karke shuru karta hai, **turn switch** right par. **Batao theek `t` seconds baad wo kahan hai, muh kis taraf hai, aur usne kitne turns liye.**

Har second wo theek ek kaam karta hai:

- Agar uski direction me agla cell wall hai ya floor ke bahar, to wo move nahi karta. Switch jis side dikhata hai us side 90 degrees ghoomta hai, phir switch flip hota hai (right se left, left se right). Ye ek **turn** hai.
- Warna ek cell aage badhta hai. Naye cell me pad `*` ho to switch flip hota hai.

Function `robotReport(grid, t)` likho (Python aur C me: `robot_report`). Rows aur columns 1 se gine jaate hain. Direction `N`, `E`, `S` ya `W` hai.
