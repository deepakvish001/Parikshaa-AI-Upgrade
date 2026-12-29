**`FactBook` class likho, jo customer ka har fact sirf ek baar nikaale, aur `AllTrue` rule.** Gaon ke bank mein ek rule ko aksar wo chahiye hota hai jo doosre rule ne nikaala, aur kuch rules dheeme hain kyunki wo doosre office mein phone karte hain.

Fact ka ek naam aur ek poora number hota hai. Use ya to koi insaan deta hai ya koi rule nikaalta hai. `Rule` interface diya hua hai. Usme ek method hai, `work(book)`, jo apne fact ka number deta hai. Kaam karte waqt wo har us fact ke liye `book.get(name)` call karta hai jo use chahiye.

`FactBook()` khaali shuru hota hai:

- `give(name, value)` diya hua fact likhta hai, ya use badalta hai.
- `define(name, rule)` batata hai ki ye fact is rule se niklega. Abhi kuch nahi nikaala jaata.
- `get(name)` fact ka number deta hai. Jo naam na diya gaya hai na define hua hai wo `0` hai, aur baad mein diya ja sakta hai.

Define kiya fact tab nikaala jaata hai jab kisi ko pehli baar chahiye, aur phir rakh liya jaata hai. **Wo phir se tabhi nikaala jaata hai jab uski zaroorat ho aur uske neeche kuch badla ho.** Theek theek:

- Jab `give` number badalta hai, to har define kiya fact jisne pichhli baar nikalte waqt ye number use kiya tha, ab valid nahi rehta, aur jisne aisa fact use kiya wo bhi nahi, aur aise hi aage.
- Baaki saare facts valid rehte hain. Jo fact usse pehle kabhi use hua tha, par pichhli baar nahi, uska koi matlab nahi.
- Wahi number dena jo fact ka pehle se hai (naye naam ke liye `0` bhi) kuch nahi badalta.

`AllTrue(names)` ek rule hai: `1` jab list ka koi fact `0` na ho, warna `0`. Wo list ke kram mein poochta hai aur **pehle `0` par ruk jaata hai**, taaki uske peeche ke facts bekaar mein na nikaale jaayein. Khaali list par wo `1` hai.

Program ke paas apne aur rules hain, aur jab bhi define kiya fact nikaala jaata hai wo likh leta hai. Wo do books rakhta hai, har customer ki ek. Koi naam diya hua aur define kiya, dono kabhi nahi hota, ek book mein wo zyada se zyada ek baar define hota hai, aur kisi fact ko khud ki zaroorat nahi hoti, doosron ke zariye bhi nahi.
