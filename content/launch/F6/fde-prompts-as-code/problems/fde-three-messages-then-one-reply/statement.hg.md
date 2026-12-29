Lotus Lawn apne guests ko phone chat par jawab deta hai. Zyadatar replies model likhta hai, aur beech beech mein office ki Meena jawab deti hai. Chat ka log saaf baatcheet jaisa nahi dikhta: guest teen chhote messages likh deta hai tab koi jawab deta hai, network entries der se laata hai, aur staff beech mein ek doosre ke liye notes chhodta hai. Model ki service aisi list lene se mana karti hai: use `user` aur `assistant` roles **baari baari** chahiye.

**`to_turns(log)` likho.** Har entry mein `at` (seconds), `who` aur `text` hai. `who` inme se ek hai:

- `guest`: iska role `user` banta hai;
- `helper`: model ki pehle ki reply, `assistant` banti hai;
- `staff`: insaan ka guest ko jawab, ye bhi `assistant` banta hai, aur text ke aage `(staff) ` lagta hai, taaki model jaane ki waada insaan ne kiya;
- `note`: sirf staff ke liye. Ye model tak kabhi nahi jaata.

Aise karo:

1. Entries ko `at` ke kram mein rakho. Jinka `at` barabar hai, wo log wale kram mein rehti hain.
2. Notes chhod do, aur har wo entry bhi jiska text khaali hai ya sirf white space hai.
3. Ek hi role ke padosi ek turn ban jaate hain, unke texts `\n` se jude hue.
4. List guest se shuru honi chahiye: shuruaat mein assistant turn ho to use chhod do.
5. Agar aakhri turn guest ka nahi hai to koi jawab ka intezaar nahi kar raha: `[]` return karo.

Dicts ki list return karo, `role` aur `content` ke saath.
