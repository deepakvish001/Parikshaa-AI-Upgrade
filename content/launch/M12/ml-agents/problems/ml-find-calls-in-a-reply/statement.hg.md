Travel desk ka language model ek hi reply mein baatein bhi karta hai aur orders bhi deta hai:

`Sure! @search{"from":"Pune","day":3} I will look now.`

Desk ko orders alag nikaalne hain. Order **shuru** hota hai `@` se, phir ek naam jisme ek ya zyada letters `a` se `z` ya `_` hon, phir turant ek `{`. `@` se pehle kya hai, usse farq nahi padta.

Order ki **body** us `{` se us `}` tak hai jo use band karta hai. Body ke andar braces jodi mein khulte aur band hote hain, par quoted text ke andar ka brace sirf ek letter hai. Quoted text ek `"` par shuru hota hai aur agle `"` par khatam; uske andar backslash aur uske baad ka character text ka hissa hain, isliye `\"` use khatam nahi karta. Quoted text ke bahar backslash ka koi khaas matlab nahi.

Reply ko baayein se daayein padho:

1. Agli shuruaat dhoondho. Na ho to ruko.
2. Agar uski body kabhi band nahi hoti, to order toota hua hai. **Uske `{` ke theek baad** se aage padho.
3. Agar body band hoti hai, to body ko `json.loads` se JSON ki tarah padhne ki koshish karo. Na padhi jaaye to order toota hua hai. Dono haal mein **band karne wale `}` ke theek baad** se aage padho. Isliye band body ke andar jo order jaisa dikhe, wo order nahi hai.

**`find_calls(text)` likho.** Pairs `(name, args)` ki list return karo, jis kram mein mile: `args` JSON wala dict hai, ya toote order ke liye `None`. Koi order na ho to khaali list.
