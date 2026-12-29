Har purani ride ke liye driver ki wo feature value dhundho jo live model us minute par sach mein dekh sakta tha.

**`known_then(driver, measured, delay, value, ask_driver, ask_time, alive, fallback)` likho.** Pehle chaar length `n` ke arrays hain, har jagah ek record, kisi khaas order mein nahi. Record batata hai ki wo kis driver ka hai, kis minute **measured** hua aur uski value. Wo minute `measured + delay` se hi **usable** hota hai. `ask_driver` aur `ask_time` ki length `m` hai: har ek ek ride.

Driver `a` ki minute `q` wali ride ke liye:

- Sirf driver `a` ke wo records ginte hain jinka `measured + delay ≤ q` ho.
- Sabse **naye measured** minute wala lo. Kai hon to jo sabse aakhir mein usable hua; phir bhi barabar ho to input mein baad wala.
- `q - measured > alive` ho to record bahut purana hai. Tab, aur jab koi record na gine, value `fallback` hai.

**Length `m` ke do arrays return karo**: values, aur use hue records ki ages `q - measured`, jahan fallback laga wahan `-1`. Inputs ko mat badalna.

15,000 records aur 15,000 rides par har ride ko har record se compare karna bahut slow hai.
