**`LookBook` aur `Board` classes likho** ek board game ke liye, jisme bahut saare pieces ek painted look share karte hain, par har piece ka apna square hota hai.

Diya hua hai: `Look` ke fields `kind` aur `colour` hain aur method `draw(square)` hai, jo `red-guard@5` jaisa text deta hai. `Artist` ka method `paint(kind, colour)` hai, jo naya `Look` banata hai aur use likh leta hai.

- `LookBook(artist)`: `look(kind, colour)` is jodi ka ek hi look deta hai. Artist use sirf tab paint karta hai jab wo pehli baar maanga jaaye.
- `Board(book)` khaali shuru hota hai. Kai boards ek book share kar sakte hain.
  - `place(id, kind, colour, square)` false deta hai agar is `id` ka piece is board par khada hai ya square bhara hai. Warna piece ko wahan rakhta hai aur true deta hai.
  - `move(id, square)` ek text deta hai: `nobody` jab piece board par nahi hai; `blocked` jab square par apne hi colour ka piece hai, wo khud bhi; `took x` jab wahan doosre colour ka piece `x` hai, jo board se hat jaata hai; warna `moved`.
  - `promote(id, kind)` **sirf is ek piece** ko naya kind deta hai aur true deta hai, ya false jab wo board par nahi hai. Colour aur square wahi rehte hain. Baaki saare pieces ke looks waise hi rehte hain.
  - `at(square)` square par khade piece ki id deta hai, ya `-`.
  - `lookOf(id)` piece ka look object deta hai, ya kuch nahi (`None`, `null`, `nullptr`) jab wo board par nahi hai.

Jo call mana ho jaaye uski wajah se artist kuch paint na kare. Jo id board se hat gayi use phir se rakha ja sakta hai.

Python mein `lookOf` ka naam `look_of` hai.
