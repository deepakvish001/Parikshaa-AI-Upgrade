Jis reply me model baat bhi karta hai aur orders bhi deta hai, usme se tool calls (orders) nikaalo:

`Sure! @search{"from":"Pune","day":3} I will look now.`

Order `@` se **shuru** hota hai, phir `a` se `z` ya `_` ke ek ya zyada letters ka naam, phir turant `{`. `@` se pehle kya hai, matter nahi karta. Order ki **body** us `{` se use band karne wale `}` tak hai. Body ke andar braces pairs me khulte aur band hote hain, par quoted text ke andar brace sirf ek letter hai. Quoted text `"` se shuru hokar agle `"` par khatam hota hai; uske andar backslash aur uske baad wala character text ka hissa hain, to `\"` use khatam nahi karta. Quoted text ke bahar backslash ka koi khaas matlab nahi.

Reply baayein se daayein padho:

1. Agli shuruaat dhoondo. Na mile to ruko.
2. Body kabhi band na ho to order toota hai. Uske **`{` ke theek baad** se padhna jaari rakho.
3. Body band ho to use `json.loads` se JSON padhne ki koshish karo. Fail ho to order toota hai. Dono me **band karne wale `}` ke theek baad** se padho. Yaani band body ke andar order jaisa dikhne wala order nahi hai.

**`find_calls(text)` likho.** Mile order me `(name, args)` pairs ki list return karo: `args` JSON wala dict hai, ya toote order ke liye `None`. Koi order na ho to khaali list.
