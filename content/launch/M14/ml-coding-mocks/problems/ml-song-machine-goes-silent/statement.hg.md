**Interviewer:** "Ye machine antakshari khelti hai: ek ek word karke gaana likhti hai. Wo ajeeb baatein na bole, isliye sirf sabse likely words chune ja sakte hain. Par kabhi kabhi wo chup ho jaati hai: mera function `-1` return karta hai, koi word hi nahi. Ye tab zyada hota hai jab machine ek word ke baare mein bahut sure ho. Ise theek karo."

Ise **ye karna chahiye**. `n` words hain jinke kachche scores $z_0, \ldots, z_{n-1}$ hain. Unke chances hain

$$q_i = \frac{\exp(z_i)}{\sum_j \exp(z_j)}$$

1. Words ko ghatte score ke kram mein rakho. Score barabar ho to chhota index pehle aata hai.
2. Aage se words lo, aur jaise hi unke chances ka sum `p` tak **pahunche**, yaani kam se kam $p - 10^{-9}$ ho, ruk jao. Jis word se sum `p` tak pahuncha, wo bhi liya jaata hai. Isliye kam se kam ek word hamesha liya jaata hai.
3. Liye gaye words ke chances ko unke sum se bhaag do, taaki wo phir se 1 tak judein.
4. In naye chances ko aage se jodte jao. Chuna hua word wo pehla word hai jahan running sum $u + 10^{-9}$ se **zyada** ho, jahan `u` diya hua number hai, 0 se 0.9999 tak.

**`pick_word(scores, p, u)` ko theek karo.** `scores` 1-D float array hai. Chune hue word ka index (ginti 0 se) aur uska **naya** chance return karo. Jawab kabhi `-1` nahi hota. Inputs ko mat badalna. Ready function `chances` sahi hai.

Starter mein poora toota hua program hai. Ek se zyada galti ho sakti hai.
