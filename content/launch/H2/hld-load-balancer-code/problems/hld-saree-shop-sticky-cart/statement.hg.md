**Ek class `Sticky` likho jo saree shop ki site ke har customer ko cart ke liye ek pakka server de, aur server down ya up hone par bataye ki kin customers ke cart hilenge.**

Cart ek server ki memory me rehta hai, isliye kam hi hilne chahiye. Function `score(user, server)` tumhe diya hua hai. **Har pal user ka server wo hai jiska is user ke saath score sabse bada hai, un servers me jo up hain.** Scores barabar hon to wo server naam jeetta hai jo Python me chhota hai (`"s13" < "s30"`). Koi server up na ho to user ka server `None` hai.

Program ek `Sticky()` banata hai. Shuru me koi server up nahi hai aur koi user **known** nahi hai.

- `visit(user)` user ka server lautata hai, ya `None`. Pehli visit se user **known** hai, tab bhi jab jawab `None` tha.
- `up(server)`: ye server ab se up hai. Wo naya ho sakta hai ya wo jo down tha.
- `down(server)`: ye server ab up nahi hai.

`up` aur `down` un **known** users ki list lautate hain jinka server is call se badal gaya; `None` se server par, ya server se `None` par jaana bhi gina jaata hai. List users ki **pehli visit** ke kram me hai. Koi na hile to `[]` lautao. Jo server up hai uska `up`, ya jo up nahi hai uska `down`, kuch nahi badalta aur `[]` lautata hai.

**Java, C++ aur JavaScript me.**

- `None` ki jagah `visit` Java aur JavaScript me `null` lautata hai, C++ me `nullopt` (wahan wo `optional<string>` lautata hai).
- `up` aur `down` Java me `List<String>`, C++ me `vector<string>` aur JavaScript me array lautate hain.
- Chhota naam wo hai jo order me pehle aata hai: Java me `compareTo` se, C++ aur JavaScript me `<` se.
- Java me `score` class `Sticky` ka static method hai: `score(user, server)` call karo.
