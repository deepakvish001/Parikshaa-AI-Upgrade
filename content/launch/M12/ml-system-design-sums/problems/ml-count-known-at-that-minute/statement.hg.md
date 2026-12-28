Ek cab app apne drivers ke numbers rakhti hai, jaise "pichhle ghante ke trips". Har record batata hai ki wo kis driver ka hai, kis minute **naapa** gaya aur value kya hai. Wo model tak turant nahi pahunchta: wo minute `measured + delay` se **usable** hota hai, aur har record ka delay alag hai. Isliye purana naap naye ke baad bhi pahunch sakta hai.

Ab team purani rides se training rows banati hai. Driver `a` ki minute `q` wali ride ki row mein theek wahi hona chahiye jo live model dekh sakta tha:

- Driver `a` ke sirf wo records ginte hain jo `q` par usable the: `measured + delay ≤ q`.
- Unmein se **sabse baad mein naapa** hua lo. Agar kai ka naapne ka minute barabar ho, to jo sabse baad mein usable hua; wo bhi barabar ho to jo input mein sabse baad mein aata hai.
- Agar wo record `alive` minute se purana hai, yaani `q - measured > alive`, to us par bharosa nahi. Tab, aur tab bhi jab koi record na gine, row ko value `fallback` milti hai.

**`known_then(driver, measured, delay, value, ask_driver, ask_time, alive, fallback)` likho.** Pehle chaar lambai `n` ke arrays hain, har jagah ek record, kisi khaas kram mein nahi. `ask_driver` aur `ask_time` ki lambai `m` hai. Lambai `m` ke do arrays return karo: values, aur istemaal hue records ki umar `q - measured`, jahan fallback laga wahan `-1`. Inputs ko mat badalna.

15,000 records aur 15,000 rides ho to har ride ko har record se compare karne wale seedhe loops bahut dheeme hain.
