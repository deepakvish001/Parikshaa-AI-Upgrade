Ek mandir chhote model se batata hai ki gate par line kitni lambi hogi. Naye release mein $n$ badlaav hain, 1 se $n$ tak number wale: nayi safai ka step, doosra rate, nayi library waghairah. Sabke saath training run fail hota hai. Har badlaav ko akele bhi chalaya gaya, aur wo har run theek tha.

Wajah team ko ab pata hai: **theek do** badlaav saath nahi chalte. Run tab fail hota hai jab dono load hon, aur baaki har haal mein pass hota hai, chahe saath mein kuch bhi ho. Kaunse do, ye kisi ko nahi pata.

Ek sawaal yaani ek training run. `ask(changes)` badlaav ke numbers ki list leta hai, theek unhe load karta hai, aur run fail ho to `True`, pass ho to `False` return karta hai. Do niyam hain:

- Test machine chhoti hai. Ek sawaal mein zyada se zyada `room` $= \lfloor n / 2 \rfloor + 1$ alag badlaav load ho sakte hain. Usse bade sawaal par program `Too many changes` print karke ruk jaata hai.
- Runs mein paisa lagta hai. Ek case mein zyada se zyada $2 \cdot \lceil \log_2 n \rceil + 3$ sawaal hain. Ek bhi zyada hua to program `Too many questions` print karke ruk jaata hai.

Har $n$ aur har pair ke liye dono limits nibhayi ja sakti hain.

**`find_pair(n, room, ask)` ko** wo do numbers return **karne chahiye**, kisi bhi order mein; program chhota pehle print karta hai. Pair ke baare mein use sirf `ask` se hi pata chal sakta hai.

**Logon ko kya dikhta hai.** Tool kabhi niyam nahi todta aur hamesha do badlaav batata hai. Jab do kharaab badlaav ke numbers paas paas hon, to wo aksar sahi hota hai. Bahut se doosre releases mein wo do bekasoor padosi bata deta hai: sirf unhe load karo to run pass ho jaata hai.

Program chalta hai. **Galti dhoondo aur `find_pair` ko theek karo.**
