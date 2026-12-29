**`Container` aur `Request` classes likho**, taaki har part utna hi jiye jitna uski lifetime kehti hai.

`Part` mein `describe()` aur `close()` hain. **Maker** ek function hai jo `Request` leta hai aur naya part return karta hai; zaroori parts wo usi request se maangta hai. Dono program laata hai.

`Container()` khaali shuru hota hai aur uske do methods hain:

- `put(name, lifetime, maker)` maker ko rakhta hai. Wo kuch nahi banata.
- `openRequest()` ek nayi, khuli `Request` return karta hai. Ek saath kai khuli ho sakti hain.

`Request` ke do methods hain. `get(name)` lifetime ke hisaab se part deta hai:

- `single`: poore container ke liye ek part. Wo tab banta hai jab kisi bhi request mein pehli baar maanga jaaye, aur uske baad har request ko wahi milta hai.
- `request`: har request ke liye ek part, jo us request ke pehli baar maangne par banta hai.
- `fresh`: har baar maangne par naya part.

`close()` request ko khatam karta hai. Wo us request mein bane har `request` part par ek baar `close()` call karta hai, **jo sabse baad mein bana wo pehle**. Part tab bana maana jaata hai jab uska maker return kare, isliye uski zarooratein usse pehle bani hain. `single` aur `fresh` parts kabhi close nahi hote.

`close()` ke baad is request par `get` null deta hai (Python mein `None`, C++ mein `nullptr`) aur kuch nahi banata, aur doosra `close()` kuch nahi karta. Container aur uski baaki requests chalti rehti hain.

Python mein method ka naam `open_request` hai.
