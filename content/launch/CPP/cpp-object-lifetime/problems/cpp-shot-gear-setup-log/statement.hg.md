Film set par har saaman apna naam bolta hai. **Do classes likho, `Gear` aur `Shot`.**

`Gear g(kind, id)` ek letter aur ek number leta hai. Bante hi wo `+` ke saath letter aur number print karta hai, jaise `+L7`. Copy hone par naya object `*L7` print karta hai. Marte waqt `-L7` print karta hai. Har cheez apni alag line mein. `Gear::onSet()` ek static function hai: abhi zinda `Gear` objects ki ginti, copies samet.

`Shot s(id)` ke paas teen `Gear` members hain: light `L`, camera `C` aur mic `M`, sab usi `id` ke saath. Inka setup light, camera, mic ke order mein hona chahiye. Teeno taiyaar hone ke baad constructor `ready` aur id print karta hai. Shot marte waqt pehle `wrap` aur id print karta hai, aur uske baad hi uska saaman pack hota hai, mic sabse pehle. Shot ki copy apne teeno members copy karti hai aur apna kuch print nahi karti; jab copy marti hai to kisi bhi shot jaisa hi karti hai.

Classes ke aas paas ka program likha hua hai. Wo shots ko local objects, temporaries aur by value pass hui copies ki tarah banata hai, aur kuch akele gear (kind `P`) ek store mein rakhta hai.
