`n` diye ek circle me hain, `1` se `n` tak **clockwise** numbered, aur diya `n` ke baad diya `1` aata hai. Diya `i` ki lau ki height `h[i]` hai. Kisi diye se clockwise ek step me ek diya chalo, aur shuru wali lau se **strictly unchi** pehli lau par ruko. Barabar height nahi ginti.

**Har diye ke liye steps ki ginti print karo, ya koi uncha diya na ho to `-1`.**

Jaise heights `6 2 7 2 5 3` me height `5` se `3` paar karke start ke paar `6` milta hai: 2 steps.

`stepsToTaller(h)` function likho (Python aur C me: `steps_to_taller`) jo har diye ka jawab lautaaye. **Indices ka stack** use karo: `n` `10^5` ho to har diye se chalna bahut slow hai.
