Agent ki chat ko token budget ke andar rakho, sabse purane messages ko ek summary me samet kar.

Chat me `n` messages hain. Message $i$ me `tokens[i]` tokens hain. Message 0 desk ka **system note** hai. Tool ka result wale message ka `link[i]` us message ka number hai jisne call ki; baaki har message ka `link[i] = -1`.

Moment $m$ par chat me messages $0$ se $m-1$ hain. $1 \le p \le m-1$ wala **cut** $p$ chuno aur bhejo:

- system note, hamesha;
- messages $1$ se $p-1$ ka summary. $p = 1$ ho to summary nahi aur wo 0 tokens leta hai. Warna un messages ke kul tokens $F$ ho, to wo leta hai

$$\text{head} + \left\lceil \frac{F}{\text{shrink}} \right\rceil$$

- messages $p$ se $m-1$ jaise hain.

Result kabhi apni call ke bina nahi bhejte. To wo cut allowed nahi jisme rakhe message $i \ge p$ ki call $0 \le$ `link[i]` $< p$ par ho.

**`remember(tokens, link, moments, budget, head, shrink)` likho.** `moments` ke har $m$ ke liye wo **sabse chhota** allowed cut dhoondo jiske poore prompt me zyada se zyada `budget` tokens hon. `(q, 3)` shape ka integer array return karo: cut, summary ke tokens aur poore prompt ke tokens. Koi cut fit na ho to row `-1 0 0`. Har moment poori chat se nikaala jaata hai, pehle ke summary se nahi. Inputs ko mat badalna.

Har pooche gaye moment par ab tak ki calls ke saare results aa chuke hain. 20,000 messages aur 20,000 moments ho sakte hain.
