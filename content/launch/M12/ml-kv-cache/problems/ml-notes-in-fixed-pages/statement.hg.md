Paged KV cache simulate karo: chats ke notes fixed size ke blocks me rehte hain, jinhe forks share karte hain aur sirf likhne par copy karte hain.

Ek pool me `B` slots wale `P` **blocks** hain, har slot ek token. `L` tokens wali chat blocks ki list use karti hai: sab bhare, shayad aakhri chhod kar. Do chats ek block **share** kar sakti hain. Shuru me saare blocks khaali. Events ek ek karke aate hain:

- **`0 id n` (add):** nayi chat `id` naye blocks me `n` tokens ke saath shuru, kam se kam blocks me.
- **`1 id new` (fork):** nayi chat `new` chat `id` ki copy. Wo `id` ke **saare** blocks share karti hai, aakhri bhi, aur koi naya block nahi chahiye.
- **`2 id n` (grow):** chat `id` ko `n` aur tokens. Wo pehle aakhri block ke khaali slots bharte hain, phir naye blocks. Par aakhri block me khaali slots hon **aur wo share ho**, to koi usme nahi likh sakta: chat `id` pehle use apne naye block se badalti hai jisme tokens ki copy ho. Baaki chats purana rakhti hain. Bhara aakhri block kabhi copy nahi hota.
- **`3 id 0` (free):** chat `id` khatam. Jab koi chat use na kare to block pool me wapas.

Event **refuse** hota hai aur kuch nahi badalta agar use free se zyada naye blocks chahiye, chat `id` nahi hai (fork, grow, free ke liye), ya nayi chat (add me `id`, fork me `new`) pehle se hai. Khatam chat maujood nahi, to uska number dobara use ho sakta hai.

**`run_pool(P, B, kind, who, arg)` likho.** `kind`, `who` aur `arg` har event ke teen numbers wale integer arrays hain. Teen cheezein return karo: har event ke baad **used blocks** ki ginti ka array, har event ke baad **wasted slots** ka array (used blocks me khaali slots, shared block ek baar), aur refused events ki ginti.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
