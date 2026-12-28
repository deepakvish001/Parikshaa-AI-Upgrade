Ek model server (yahan CPU par simulated) kai chats ki keys aur values ko `P` **blocks** ke ek pool mein rakhta hai. Har block mein `B` slots hain, ek token ka ek slot. `L` tokens wali chat blocks ki ek list use karti hai: sab bhare hue, shayad aakhri ko chhod kar. Do chats ek block **share** kar sakti hain. Shuru mein saare blocks free hain.

Events ek ek karke aate hain:

- **`0 id n` (add):** nayi chat `id` naye blocks mein `n` tokens se shuru hoti hai, jitne kam blocks ho sakein.
- **`1 id new` (fork):** nayi chat `new` chat `id` ki copy ban kar shuru hoti hai. Wo `id` ke **saare** blocks share karti hai, aakhri bhi, aur use koi naya block nahi chahiye.
- **`2 id n` (grow):** chat `id` ko `n` aur tokens milte hain. Wo pehle uske aakhri block ke khaali slots bharte hain, phir naye blocks mein jaate hain. Par agar aakhri block mein khaali slots hain **aur wo** kisi doosri chat ke saath **shared hai**, to usmein koi nahi likh sakta: chat `id` pehle use apne ek naye block se badalti hai, jismein tokens ki copy hoti hai. Baaki chats purana block rakhti hain. Bhara hua aakhri block kabhi copy nahi hota.
- **`3 id 0` (free):** chat `id` khatam. Block pool mein tab wapas jaata hai jab use koi chat use nahi karti.

Event **refuse** hota hai aur kuch bhi nahi badalta, agar use jitne naye blocks chahiye utne free nahi hain, agar chat `id` maujood nahi hai (fork, grow aur free ke liye), ya agar nayi chat (add mein `id`, fork mein `new`) pehle se maujood hai. Khatam hui chat maujood nahi hai, isliye uska number phir se use ho sakta hai.

**`run_pool(P, B, kind, who, arg)` likho.** `kind`, `who` aur `arg` integer arrays hain, har event ke teen numbers. Teen cheezein return karo: har event ke baad **used blocks** ki ginti ka array, har event ke baad **wasted slots** ki ginti ka array (used blocks ke khaali slots, shared block ek hi baar gina jaata hai), aur refuse hue events ki ginti.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
