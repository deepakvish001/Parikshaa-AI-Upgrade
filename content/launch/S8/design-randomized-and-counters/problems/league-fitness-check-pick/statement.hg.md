Ek football league un players ka pool rakhti hai jinhe achanak fitness check ke liye bulaya ja sakta hai. Pool ke players places `0, 1, 2, ...` ki ek line me bina gap ke baithte hain.

- `join(id)`: agar player pool me nahi hai, to use line ke **aakhir** me rakho aur `1` lautao. Warna `0` lautao.
- `leave(id)`: agar player pool me hai, to use hata do. Line ke **aakhir** wala player khaali jagah me aa jaata hai (jaane wala aakhir me hi tha to koi nahi hilta). `1` lautao. Wo pool me nahi tha to `0` lautao.
- `pick(r)`: place `r % size` wale player ki id lautao, jahan `size` pool ke players ki ginti hai. Koi hataya nahi jaata. Pool khaali ho to `-1`.

Random number `r` tumhe diya jaata hai, isliye har jawab tay hai.

**Class `CheckPool` likho**, khaali constructor aur ye teen methods ke saath, har ek O(1) average time me. C me naam `pool_new`, `pool_join`, `pool_leave` aur `pool_pick` hain.
