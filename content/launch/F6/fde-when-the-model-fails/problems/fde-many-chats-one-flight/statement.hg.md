Jo ek jaise sawaal ek hi waqt par intezaar mein hain, un sabke liye ek hi model call karo.

Ek flight 18:05 par cancel hoti hai, aur ek minute mein 140 passengers airline ki chat se apne bag ke baare mein poochhte hain. Pehle jawab mein 20 second lagte hain, tab tak kuch save nahi hota, aur 140 ek jaisi calls provider par bhaari padti hain.

**Class `Together` likho.** Program ek object banata hai, `Together(app, tries, old)`, aur time ke kram mein uske methods call karta hai. Wo `app` ke zariye kaam karte hain:

- `app.now()`: time seconds mein.
- `app.start(key)`: model ki call shuru karta hai aur uska number deta hai: 1, 2, 3, …
- `app.cancel(call)`: chalti hui call rokta hai.
- `app.send(who, text)`: passenger ko jawab bhejta hai, ya `None` yaani "maaf kijiye, jawab nahi mila".

Ek hi `key` wale sawaal ek jaise hain.

**`ask(who, key)`**: ek passenger poochhta hai.

- Wo is key ke liye pehle se intezaar kar raha hai to kuch mat karo.
- Warna is key ki wo chalti call lo jo **sabse baad mein shuru** hui. Wo zyada se zyada `old` second pehle shuru hui ho to passenger bhi usi ka intezaar karta hai.
- Aisi call na ho, ya zyada purani ho, to nayi call shuru karo. Purani call apne intezaar karne walon ke liye chalti rehti hai.

**`answer(call, text)`**: text un sabko bhejo jo is call ka intezaar kar rahe hain, usi kram mein jisme unhone poochha. Call khatam.

**`fail(call)`**: is group ke liye `tries` se kam calls hui hon to usi key ke saath **ek** nayi call shuru karo. Poora group usi kram mein uska intezaar karta hai, aur wo abhi shuru hui maani jaati hai. Warna har ek ko kram se `None` bhejo.

**`leave(who)`**: passenger ab kisi cheez ka intezaar nahi karta. Jis call ka ab koi intezaar nahi karta use cancel karo, sabse chhota number pehle.

Khatam ya cancel ho chuki call ki khabar ignore karo.
