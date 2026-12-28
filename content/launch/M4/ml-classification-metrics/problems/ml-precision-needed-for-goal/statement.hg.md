Surat ki ek sari dukaan ke app mein search box hai. Uske results ke liye humein 0 se 1 tak ke do shares pata hain:

- **precision** $P$: jo dikhaya gaya usme se kitna sach mein chahiye tha,
- **recall** $R$: jo chahiye tha usme se kitna dikhaya gaya.

Team in dono ko ek number $\beta$ (bolo "beta") ki madad se ek score mein jodti hai. $\beta$ 1 se bada ho to recall zyada maayne rakhta hai, aur $\beta$ 1 se chhota ho to precision:

$$F_\beta = \frac{(1 + \beta^2) \cdot P \cdot R}{\beta^2 \cdot P + R}$$

Recall pehle se tay hai. Boss score ka ek target $T$ batata hai. **Kaunsi precision $P$ se $F_\beta$ theek $T$ ke barabar hoga?**

Pehle pencil uthao. $F_\beta$ ki jagah $T$ likho, phir cheezein idhar udhar karo jab tak $P$ akela na reh jaaye. Uske baad code chhota sa hai.

**`precision_needed(recall, beta, target)` likho.** Teeno barabar lambai ke 1-D float arrays hain, aur har jagah ek sawaal hai. Har sawaal ke liye zaroori precision ka float array return karo. Agar 0 se badi aur 1 tak ki koi precision target tak nahi pahunchti, to jawab `-1` hai.

Precision theek 1 ho sakti hai. Computer rounding karta hai, isliye `1 + 1e-9` tak ke result ko pahunch mein maano aur uske liye 1 return karo. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
