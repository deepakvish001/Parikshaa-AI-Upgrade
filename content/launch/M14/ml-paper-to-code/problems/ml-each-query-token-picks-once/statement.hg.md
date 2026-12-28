Neeche is problem ke liye likha gaya ek method section hai. **Usse search engine banao.** Saare tokens par seedha loop sabse bade inputs ke liye bahut dheema hai.

### Setup

Zyadatar search engines poore text ko ek hi vector mein daba dete hain. Ye engine **har token** ka vector rakhta hai, aur query aur document sirf ant mein milte hain.

Token 0 se $V - 1$ tak ka ek whole number hai. Token 0 khaas token `[MASK]` hai; diye hue text mein wo kabhi nahi aata. Kuch tokens punctuation marks hain; unke number diye hain.

### Method

**Encoder.** Language model ki jagah ek chhota encoder hai. Token table $E$ mein $V$ rows hain aur place table $P$ mein $M$ rows, dono mein $d$ columns. Text ki place $p$ (ginti 0 se) par khade token $w$ ka vector hai

$$x = \frac{E_w + P_p}{\|E_w + P_p\|}$$

jahan $\|\cdot\|$ aam lambai hai, yaani squares ke sum ka root. Isliye har vector ki lambai 1 hai, aur ek hi token ke alag places par alag vectors hain.

**Query.** Har query ko theek $N_q$ tokens ka banaya jaata hai. Lambi query apne pehle $N_q$ tokens ke baad kaat di jaati hai. Chhoti query ke ant mein `[MASK]` tokens bhare jaate hain. Saare $N_q$ tokens encoder se guzarte hain aur score mein **sab** hissa lete hain, `[MASK]` tokens aur punctuation bhi.

**Document.** Poora document encoder se guzarta hai. Uske baad punctuation tokens ke vectors phenk diye jaate hain. Baaki vectors store hote hain.

**Score.** Har query vector $q_i$ document $D$ ke stored vectors mein apna sabse achha saathi dhoondhta hai, aur sabse achhi values jod di jaati hain:

$$S(D) = \sum_{i=1}^{N_q} \max_{x \in D} \ q_i \cdot x$$

**Search.** Sabse zyada score wale $k$ documents return karo, sabse achha pehle. Score barabar ho to chhota document number pehle aata hai. Jis document ka koi vector store nahi hua wo kabhi return nahi hota, isliye $k$ se kam nateeje bhi ho sakte hain.

### Kya report hota hai

Stored vectors ki ginti, aur har query ke liye mile hue documents aur unke scores.

**Teen functions likho:**

- `encode(tokens, E, P)`: ek text, yaani tokens ka 1-D array, ke unit vectors return karo, shape `(len(tokens), d)`.
- `build_index(docs, E, P, punct)`: `docs` 1-D arrays ki list hai, `punct` 1-D array. Return karo `vectors`, saare stored vectors ek document ke baad ek, shape `(S, d)`, aur `owner`, shape `(S,)`, har row ka document number.
- `search(vectors, owner, query, E, P, nq, k)`: `query` ek query hai, jaisi di gayi. Document numbers ka array aur unke scores ka array return karo.

Inputs ko mat badalna. Functions ke aas paas ka program cases padhta hai aur result print karta hai.
