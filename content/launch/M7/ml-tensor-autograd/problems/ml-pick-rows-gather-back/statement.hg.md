Language model apni list ke har word ke liye numbers ki ek row rakhta hai. Sentence apne words ki rows uthata hai, aur aam word baar baar uthaya jaata hai. Wapsi mein **har copy ek slope laati hai, aur un sabko usi ek row mein jodna hai jahan se wo aayi thi**.

Hamara chhota engine har array ko ek `Sheet` mein rakhta hai: `value` array hai, `slope` ka shape wahi hai aur wo zero se shuru hota hai, `parents` wo sheets hain jinse ye bani, aur `push` bina argument ka function hai jo is sheet ka slope parents ke slopes mein **jodta** hai. `settle(seed)` sheet ke slope par `seed` rakhta hai aur push chalata hai.

**`Sheet` ke do methods likho.** Har ek sahi `push` wali nayi `Sheet` return karta hai.

1. `pick(rows, blank)`: `rows` whole numbers ka array hai jisme 1 ya 2 axes hain. Result mein `value[rows]` hai, yaani uska shape pehle `rows` ka shape, phir sheet ke baaki axes. `blank` ya to `None` hai ya ek filler row ka number, 0 se gina hua: wo row baaki ki tarah uthti hai, par **ye pick use koi slope nahi deta**. Doosre picks ke slopes us par rehte hain.
2. `pick_along(index, axis)`: `index` mein utne hi axes hain jitne sheet mein, aur `axis` ko chhod kar lengths wahi hain. 2 axes wali sheet ke `axis = 1` ke liye:

$$\text{out}[i, j] = \text{value}[i, \text{index}[i, j]]$$

aur har doosre axis ke liye bhi isi tarah.

`rows` aur `index` ke numbers negative ho sakte hain aur dohraaye ja sakte hain: `-1` matlab aakhri jagah. `axis` bhi negative ho sakta hai. Program pehle ek hi sheet se saare picks banata hai, phir har ek ko uske apne seed se settle karta hai.
