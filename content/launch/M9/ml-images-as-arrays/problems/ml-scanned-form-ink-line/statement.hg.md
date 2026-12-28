Ek school apne admission forms scan karta hai. Ink gehri hai aur kagaz chamakta hai, par har pen aur har kagaz ka apna grey hai, isliye baantne wali line khud scan se nikalni hogi.

`img` ek `uint8` array hai jiska shape `(H, W)` hai. 0 se 254 tak ki line `T` har us pixel ko ink group mein daalti hai jiska grey **zyada se zyada `T`** ho, aur baaki sab ko paper group mein. $w_0$ aur $w_1$ dono groups mein saare pixels ke hisse hain, aur $m_0$ aur $m_1$ groups ke mean grey. `T` inhe kitna achha alag karti hai, wo ye hai:

$$B(T) = w_0 \cdot w_1 \cdot (m_0 - m_1)^2$$

Sirf wahi line gini jaati hai jismein **dono groups khaali na hon**. Sabse achhi line ka $B$ sabse bada hai. Jis line ka $B$ sabse bade se $10^{-9}$ se kam neeche ho, wo barabar achhi maani jaati hai, aur barabar achhi lines mein se **sabse chhota `T`** liya jaata hai.

Split kitna saaf hai, ye $B$ ko saare pixels ke variance $V$ se milakar dekhte hain (saare pixels ki apne common mean se doori ke squares ka sum, pixels ki ginti se divide karke):

$$\text{clear} = \frac{B(T)}{V}$$

**`ink_line(img)` likho.** `(T, B, clear)` return karo: sabse achhi line, sabse bada $B$ aur clearness. Jis scan mein saare pixels ka grey ek hi ho, use baanta nahi ja sakta: `(-1, 0.0, 0.0)` return karo. `img` ko mat badalna.
