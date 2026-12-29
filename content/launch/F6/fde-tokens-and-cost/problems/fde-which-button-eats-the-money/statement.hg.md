Homework helper mein kuch buttons hain: `photo` (sawaal ki photo bhejo), `hint`, `check-my-answer`, `note-to-parents`. Model ka bill dugna ho gaya hai, aur product head jaanna chahti hain ki pehle kis button par kaam ho. Unki apni list kehti hai "safety-check sabse mehenga hai", par us naam ka button kisi bachche ne kabhi dabaya hi nahi: ye call helper khud karta hai.

Ek baar button dabane se ek call shuru hoti hai, aur wo call doosri calls shuru kar sakti hai: photo padhna, safety check, doosri koshish. Wo aage aur bhi shuru kar sakti hain. **Ye saara paisa us button ka hai jo dabaya gaya.**

**`spend_by_button(calls)` likho.** Har call ek dict hai jisme `id`, paise mein `cost`, aur shayad ye hain:

- `parent`: us call ka `id` jisne ise shuru kiya. Ye gayab ya `None` ho to call bachche ne button dabakar shuru ki.
- `button`: wo naam jisse call log hui. Is par sirf us call mein bharosa karo jo bachche ne shuru ki. Andar ki calls mein aksar apna naam hota hai, jaise `safety-check`.

Call `"unknown"` mein jaati hai jab sabse upar bachche wali call mein `button` na ho (gayab, `None` ya `""`), ya jab upar jaate hue aisa parent aaye jo log mein nahi hai. Log tab likha jaata hai jab call khatam hoti hai, isliye parent aksar apne bachchon (children) ke **baad** hota hai.

Ek list return karo, jis button ki calls hain uske liye ek dict:

- `button`; `cost`, jod; `presses`, kitni calls bachchon ne shuru ki;
- `per_press`, cost bata presses, sabse paas ke paise tak, aadha upar jaata hai; presses na hon to `None`.

`cost` se sort karo, sabse bada pehle, barabar cost par button ke naam se. `"unknown"` hamesha sabse aakhir mein.
