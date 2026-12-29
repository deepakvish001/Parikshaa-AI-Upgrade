**`OrderQueue` class likho**, jiske through waiter cooks ko order dete hain. Usme ek baar mein thode hi order aate hain, aur raat ko use band kar sakte hain bina koi order khoye.

- `OrderQueue(limit, cond)` khaali aur khuli shuru hoti hai. Usme zyada se zyada `limit` order aate hain. `cond` ek `threading.Condition` ki tarah kaam karta hai; use rakh lo, lock bhi wahi hai aur sone ki jagah bhi sirf wahi.
- `put(order)` order ko aakhir mein jodta hai aur `True` deta hai. Queue bhari ho to sota hai. Agar queue band hai, call se pehle ya sone ke dauraan, to `False` deta hai aur order nahi jodta.
- `take()` sabse purana order nikaal kar deta hai. Queue khaali aur khuli ho to sota hai. **Band hone ke baad bhi bache hue order liye ja sakte hain.** Queue band bhi ho aur khaali bhi, tabhi `None` deta hai.
- `close()` queue band karta hai, aur uske baad koi sota nahi rehna chahiye. Doosra `close()` kuch nahi badalta.

Order whole numbers hain; `0` bhi ek order hai.

Class ke aas paas ka program likha hua hai. Wo har call alag thread mein karta hai, ek ke baad ek. Output ek jaisa rahe isliye ek waqt mein ek hi thread chalta hai: jinhe tum jagate ho unhe baari ek ek karke milti hai, jis kram mein wo soye the, aur agli call se pehle. Tumhara code kisi aur tarah wait kare to program `STUCK` print karta hai. Method exception de to us call ka `error` print hota hai.
