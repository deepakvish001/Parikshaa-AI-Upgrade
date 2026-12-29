Do indexing ops unke backward pass ke saath banao. **Value ki har copy ek slope laati hai, aur wo saare us jagah judne chahiye jahan se wo aayi.**

Har array ek `Sheet` hai: `value`, usi shape ka `slope` jo zero se shuru hota hai, `parents`, aur `push`, bina argument ka function jo is sheet ka slope parents ke slopes mein **jodta** hai. `settle(seed)` sheet ke slope par `seed` rakhta hai aur pushes chalata hai.

**`Sheet` ke do methods likho,** har ek sahi `push` wala naya `Sheet` return kare.

1. `pick(rows, blank)`: `rows` 1 ya 2 axes wala whole numbers ka array hai. Result mein `value[rows]` hai, to uska shape `rows` ka shape, phir sheet ke baaki axes hai. `blank` `None` hai ya ek filler row ka number, 0 se gina hua: wo row baaki jaisi hi pick hoti hai, lekin **ye pick use koi slope nahi deta**. Doosre picks ke slopes uspar rehte hain.
2. `pick_along(index, axis)`: `index` ke utne hi axes hain jitne sheet ke, aur `axis` ko chhodkar wahi lambaiyan. 2 axes wali sheet ke `axis = 1` ke liye:

$$\text{out}[i, j] = \text{value}[i, \text{index}[i, j]]$$

aur isi tarah har doosre axis ke liye.

`rows` aur `index` ke numbers repeat ya negative ho sakte hain (`-1` matlab aakhri jagah). `axis` bhi negative ho sakta hai. Program pehle ek sheet se saare picks banata hai, phir har ek ko apne seed se settle karta hai.
