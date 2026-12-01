Gyan Deep School ki library me ek lambi **returns shelf** hai. Wapas aayi books wahan ek qatar me rakhi jaati hain, aur har book par `1` se `n` tak uska number hai. `h` shelf ki pehli book hai, aur har book `i` ke liye, `next[i]` book `i` ke theek baad wali book hai, ya `0` agar book `i` aakhri hai.

Har shaam librarian Mrs Joseph shelf ko ek tay tareeke se sajaati hain. Pehli book se shuru karke wo books ko **`k` ke dher** me uthati hain: ek ek karke leti hain aur har book ko dher ke upar rakhti hain. Phir dher ko shelf par usi jagah upar se neeche wapas rakh deti hain. To **`k` books ka har poora dher ulte kram me wapas aata hai**. Agar aakhri dher me **`k` se kam books hain, to wo un books ko waisa hi chhod deti hain**. Dher shelf par apni jagah rakhte hain.

Jaise, agar shelf `4 7 1 3 6 2 5` hai aur `k = 3`, to dher `4 7 1`, `3 6 2` aur `5` hain. Nayi shelf `1 7 4 2 6 3 5` hai.

Tumhe kai shelves milti hain. **Har ek ke liye book numbers naye kram me, pehli book se aakhri tak, print karo.**

Ek function `reverseInGroups(nxt, head, k)` likho (Python aur C me: `reverse_in_groups`) jo links badal kar shelf ko naye kram me laaye, aur nayi pehli book lautaye. Nayi list mat banao: links badlo. Tum pointers ya references ke saath asli nodes bana sakte ho, ya array `nxt` jaise input deta hai waise use kar sakte ho, jahan `0` `nullptr` / `null` ka kaam karta hai.

> **Note:** Dher palatne se pehle pakka karo ki usme `k` books hain. Chhota aakhri dher bilkul nahi hilna chahiye.
