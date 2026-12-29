**`TurtleReader` aur `Repeat` likho: reader ek chhoti drawing language ke text ko aise step mein badalta hai jise koi bhi turtle, kitni bhi baar, follow kar sake.**

Do interfaces diye hue hain:

- `Turtle` mein `forward(n)`, `left()` aur `right()` hain.
- `Step` mein ek method hai, `run(turtle)`: wo turtle ko kram se batata hai ki kya karna hai.

Text mein inme se ek ya zyada cheezein hoti hain, aur sab words ke beech ek space:

- `forward n`, `left`, `right`: turtle ka wahi method ek baar call karo.
- `repeat n { ... }`: brackets ke beech ka sab kuch `n` baar karo. Brackets khaali ho sakte hain, aur unme doosre `repeat` bhi ho sakte hain. `n` `0` ho to kuch nahi hota.

Ye likho:

- `TurtleReader()` jisme `read(text)` hai: poore text ka ek `Step` return karta hai. Padhne se koi turtle nahi hilta. Ek reader kai text padh sakta hai, aur pehle diye hue steps waise hi rehte hain. Har text sahi hota hai.
- `Repeat(times, body)`: ek `Step` jo `body` step ko `times` baar chalata hai. `body` koi bhi `Step` ho sakta hai, wo bhi jo tumne kabhi dekha nahi.

Baaki step classes tum tay karo.

**Ek step baar baar chal sakta hai, usi turtle ke saath ya kisi aur ke saath, aur har baar wahi karta hai.** Tumhari classes ke aas paas ke program ke paas do tarah ke turtle hain, ek jo chalta hai aur ek jo har call likh leta hai, aur ek apna step, `Hop`.
