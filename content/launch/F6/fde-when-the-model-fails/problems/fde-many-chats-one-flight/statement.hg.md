Flight K712 18:05 par cancel hoti hai, uske bag utar chuke hain. Ek minute ke andar 140 passengers chat se poochhte hain ki unke bag kahan hain. Saved jawab kaam nahi aate: pehle jawab mein 20 second lagte hain, aur tab tak kuch save nahi hua. Isliye 140 ek jaisi calls model ko gayi, aur provider ne zyadatar par "busy" kaha. Airline chahti hai ki **jo ek jaise sawaal ek hi waqt par intezaar mein hain, unke liye ek hi call ho**.

**Class `Together` likho.** Program ek object banata hai, `Together(app, tries, old)`, aur use time ke kram mein batata hai ki kya hua. Tumhare methods `app` ke zariye kaam karte hain:

- `app.now()`: time seconds mein.
- `app.start(key)`: model ki call shuru karta hai aur uska number deta hai: 1, 2, 3, …
- `app.cancel(call)`: chalti hui call rokta hai.
- `app.send(who, text)`: passenger ko jawab bhejta hai, ya `None` yaani "maaf kijiye, jawab nahi mila".

Jin do sawaalon ki `key` ek hai wo ek jaise hain (key app ka doosra hissa banata hai).

**`ask(who, key)`**: ek passenger poochhta hai.

- Agar ye passenger is key ke liye pehle se intezaar kar raha hai, to kuch mat karo: log do baar daba dete hain.
- Warna is key ki wo chalti hui call dekho jo **sabse baad mein shuru** hui. Agar wo zyada se zyada `old` second pehle shuru hui thi, to passenger bhi usi ka intezaar karta hai. Agar aisi call nahi hai, ya wo zyada purani hai, to nayi call shuru karo: is beech nayi khabar aa gayi ho sakti hai. Purani call unke liye chalti rehti hai jo uska intezaar kar rahe hain.

**`answer(call, text)`**: call text le aayi. Ise un sabko bhejo jo is call ka intezaar kar rahe hain, usi kram mein jisme unhone poochha. Call khatam.

**`fail(call)`**: call fail hui. Agar is group ke liye `tries` se kam calls hui hain, to usi key ke saath **ek** nayi call shuru karo; poora group usi kram mein uska intezaar karta hai, aur wo abhi shuru hui maani jaati hai. Warna har ek ko kram se `None` bhejo.

**`leave(who)`**: passenger chat band karta hai aur ab kisi cheez ka intezaar nahi karta. Jis call ka ab koi intezaar nahi karta wo cancel hoti hai; kai hon to sabse chhota number pehle. Baaki logon ka kuch nahi jaata, chahe koi bhi gaya ho.

Jo call khatam ya cancel ho chuki hai uski khabar phir bhi aa sakti hai, kyunki network dheema hai. Use ignore karo.
