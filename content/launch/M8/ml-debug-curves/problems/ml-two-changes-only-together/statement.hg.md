Us search mein **bug dhoondho** jo wo do changes dhoondhti hai jinse training run fail hota hai.

Release mein $n$ changes hain, 1 se $n$ tak. **Theek do** saath nahi chalte: dono load hon to run fail, warna har case mein pass. Kisi ko nahi pata kaunse do.

`ask(changes)` change numbers ki list leta hai, theek unhi ko load karta hai, aur run fail ho to `True`, pass ho to `False` deta hai. Do limits:

- Ek sawaal mein zyada se zyada `room` $= \lfloor n / 2 \rfloor + 1$ alag changes. Isse bade ke baad program `Too many changes` print karke ruk jaata hai.
- Ek case mein zyada se zyada $2 \cdot \lceil \log_2 n \rceil + 3$ sawaal. Ek bhi zyada ho to program `Too many questions` print karke ruk jaata hai.

Har $n$ aur har pair ke liye dono limits nibh sakti hain.

**`find_pair(n, room, ask)` ko** dono numbers return karne chahiye, kisi bhi order mein; program chhota pehle print karta hai. Pair ke baare mein sirf `ask` se pata kar sakte ho.

**Log kya dekhte hain.** Tool kabhi limit nahi todta aur hamesha do changes batata hai. Dono kharab numbers paas paas hon to aksar sahi. Kai doosre releases mein wo do bekasoor padosi batata hai: sirf unhe load karo to run pass ho jaata hai.

**Dhoondho kya galat hai aur `find_pair` theek karo.**
