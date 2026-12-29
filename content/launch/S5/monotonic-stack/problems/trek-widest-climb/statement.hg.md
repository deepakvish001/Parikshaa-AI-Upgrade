Tumhe trek ki altitudes `a[1], ..., a[n]` chalne ke order me di hain. **Climb** pair `i < j` hai jisme `a[i] ≤ a[j]`; beech me kya hota hai usse fark nahi. Uski **width** `j − i` hai.

**Har trek ke liye sabse chaudi climb ki width print karo**, ya koi climb na ho to 0.

`widestClimb(a)` function likho (Python aur C me: `widest_climb`) jo ek trek ki ye width lautaaye. Shuru ke bilkul barabar altitude wala ant bhi ginta hai. `10^5` checkpoints par har joda check karna bahut slow hai: stack use karo.
