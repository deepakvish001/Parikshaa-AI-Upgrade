**Ek class `Desk` likho jo bank ke messages bhejti hai: OTP aur marketing offers.**

Program ek `Desk(cap, life, send)` banata hai. Samay din 0 ki shuruaat (aadhi raat) se poore minutes me hai; din me 1440 minutes hain, aur `now` kabhi peeche nahi jaata.

- `choose(user, on, start, end)` user ki pasand rakhta hai: `on` `True` ya `False` hai (offers chahiye ya nahi); `start` aur `end` din ke minutes hain, 0 se 1439. Nayi pasand purani ki jagah leti hai. Jisne nahi chuna, use offers chahiye, quiet hours nahi hain.
- `take(now, id, user, kind)` message saunpta hai; `kind` `"otp"` ya `"offer"` hai. Ye `id` pehle kabhi liya gaya ho, chahe drop ho chuka ho, to kuch mat badlo aur `False` lautao. Warna message rukta hai; `True` lautao.
- `run(now, room)` ruke hue messages ko ek baar shuru se dekhta hai: pehle saare OTP, phir saare offers, dono usi kram me jisme `take` ne unhe liya tha. `room` messages deliver hote hi run khatam; baaki ki koi jaanch nahi hoti, wo jaise the waise rukte hain. Drop hue messages, jis kram me drop hue,  `(id, reason)` ki list me lautao.

**OTP** `"late"` ke saath drop hota hai agar use `take` kiye hue `life` se zyada minutes ho gaye hon. Warna use deliver karo. Pasand, quiet hours aur cap OTP par nahi lagte.

**Offer** ki jaanch is kram me hoti hai, abhi ki pasand ke saath:

1. User ko offers nahi chahiye: `"off"` ke saath drop karo.
2. Din ka minute, `now % 1440`, user ke quiet time me hai: offer rukta hai. Quiet time `start` wale minute se shuru hota hai; `end` wala minute usme nahi aata. `start` `end` se bada ho to wo aadhi raat ke paar jaata hai; barabar hon to hai hi nahi.
3. Is run ke din, `now // 1440`, user ko `cap` offers deliver ho chuke hain: offer rukta hai.
4. Warna deliver karo.

**Deliver karne ke liye** `send("A", id)` call karo. Provider A message le le to ye `True` lautata hai. `False` aaye to `send("B", id)` call karo. B bhi fail ho to message rukta hai, aur run aage chalta hai.

Ruka hua message agle run me bhi apni jagah par rehta hai.

**Java, C++ aur JavaScript me.**

- Java me `send` teesre argument `providers` ka method hai: `providers.send("A", id)` call karo. C++ aur JavaScript me `send` Python ki tarah ek function hai.
- Java aur C++: `run` `Drop` ki list lautata hai, har ek me `id` aur `reason`.
- JavaScript: `run` ek array lautata hai, jiska har item object `{ id, reason }` hai.
- `a // b` neeche round kiya hua bhaag hai: 0 ya usse bade poore numbers ke liye Java aur C++ me `a / b`, JavaScript me `Math.floor(a / b)`.
