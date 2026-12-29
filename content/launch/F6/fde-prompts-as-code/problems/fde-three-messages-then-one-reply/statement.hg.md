Chat log ko model ke liye aisi list mein badlo jisme `user` aur `assistant` roles **baari baari** aate hain.

Lotus Lawn mein guest teen messages likh deta hai tab koi jawab deta hai, entries der se aati hain, aur staff beech mein notes chhodta hai. Model ki service aisi list nahi leti.

**`to_turns(log)` likho.** Har entry mein `at` (seconds), `who` aur `text` hai. `who` inme se ek hai:

- `guest`: iska role `user` banta hai;
- `helper`: model ki pehle ki reply, `assistant` banti hai;
- `staff`: insaan ka jawab, ye bhi `assistant` banta hai, aur text ke aage `(staff) ` lagta hai;
- `note`: sirf staff ke liye, model tak kabhi nahi jaata.

1. Entries ko `at` ke kram mein rakho. Jinka `at` barabar hai, wo log wale kram mein rehti hain.
2. Notes chhod do, aur har wo entry bhi jiska text khaali ya sirf white space hai.
3. Ek hi role ke padosi ek turn ban jaate hain, unke texts `\n` se jude hue.
4. Shuruaat mein assistant turn ho to use chhod do.
5. Aakhri turn guest ka nahi hai to koi jawab ka intezaar nahi kar raha: `[]` return karo.

**Dicts ki list return karo, `role` aur `content` ke saath.**
