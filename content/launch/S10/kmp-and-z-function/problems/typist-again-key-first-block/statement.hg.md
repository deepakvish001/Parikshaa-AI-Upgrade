Meena ko `n` chhote letters ki ek line `s` type karni hai. Ek letter type karne me 1 second lagta hai.

Uske typewriter me ek **again** button hai. Wo ise ek hi tarike se use kar sakti hai: pehle line ke pehle `L` letters type kare, phir **again** ko kuch baar dabaye. Har baar dabane se un `L` letters ki ek aur copy judti hai aur `c` seconds lagte hain. Uske baad baaki line ek ek letter karke type karti hai. Bani hui line bilkul `s` honi chahiye, aur kuch mitaya nahi ja sakta. `L` sirf ek baar chuna jaata hai. Button bilkul use na karna bhi theek hai.

**Sabse kam time batao, aur wo block length `L` bhi jo use karni hai.** Agar kai `L` se sabse kam time milta hai, to sabse chhota lo. Agar button se wo saara type karne se strictly tez nahi hoti, to `L = 0` batao.

Function `fewestPresses(s, c)` likho (Python aur C me: `fewest_presses`) jo time aur `L` lautaye.
