Travel desk ka helper apni chat model ko baar baar bhejta hai, par model zyada se zyada `budget` tokens padhta hai. Chat bahut lambi ho jaaye to sabse purane messages ek chhoti summary mein mod diye jaate hain.

Chat mein `n` messages hain. Message $i$ mein `tokens[i]` tokens hain. Message 0 desk ka **system note** hai. Jis message mein kisi tool ka result hai, uska `link[i]` us message ka number hai jisne call kiya tha; baaki har message ka `link[i] = -1` hai.

Kisi moment $m$ par chat mein messages $0$ se $m-1$ tak hote hain. Helper ek **cut** $p$ chunta hai, $1 \le p \le m-1$, aur ye bhejta hai:

- system note, hamesha;
- messages $1$ se $p-1$ ki summary. $p = 1$ ho to summary nahi hoti aur 0 tokens leti hai. Warna, un messages ke kul tokens $F$ hon, to wo itne tokens leti hai

$$\text{head} + \left\lceil \frac{F}{\text{shrink}} \right\rceil$$

- messages $p$ se $m-1$, jaise hain waise.

Result apne call ke bina kabhi nahi jaana chahiye. Isliye cut allowed nahi hai jab kisi rakhe hue message $i \ge p$ ka call $0 \le$ `link[i]` $< p$ ho.

**`remember(tokens, link, moments, budget, head, shrink)` likho.** `moments` ke har $m$ ke liye **sabse chhota** allowed cut dhoondho jiska poora prompt zyada se zyada `budget` tokens ka ho. Shape `(q, 3)` ka integer array return karo: cut, summary ke tokens aur poore prompt ke tokens. Koi cut fit na ho to row `-1 0 0` hai. Har moment poori chat se nikaala jaata hai, kisi purani summary se nahi. Inputs ko mat badalna.

Jis moment ke baare mein poocha jaata hai, tab tak kiye gaye sab calls ke results aa chuke hote hain. 20,000 messages aur 20,000 moments ho sakte hain.
