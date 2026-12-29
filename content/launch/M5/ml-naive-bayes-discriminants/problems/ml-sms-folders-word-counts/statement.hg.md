Raw SMS text ko `K` folders mein multinomial Naive Bayes se daalo, pehle se sorted SMS se seekhkar. Teen baar aaya word teen baar gina jaata hai.

**Words.** Text ko lower case karo. Word `a` se `z` aur `0` se `9` characters ka sabse lamba lagaatar tukda hai; baaki sab sirf words alag karta hai. To `Don't PAY-pay` ke words `don`, `t`, `pay`, `pay` hain.

**Seekhna.** Vocabulary training SMS ke alag words ka set hai, size $V$. Folder $c$ mein $m_{c,w}$ word $w$ kul kitni baar aaya, $M_c$ uske saare words ki ginti, aur $n_c$ uske SMS ki ginti. $n$ training SMS aur diye $\alpha$ ke saath:

$$p_{c,w} = \frac{m_{c,w} + \alpha}{M_c + \alpha V}$$

**Score.** Folder $c$ ka score naye SMS ke har word $w$ ka ek term jodta hai, repeat samet. Vocabulary se bahar ke words har folder ke liye **chhod diye** jaate hain.

$$s_c = \log \frac{n_c}{n} + \sum_{w} \log p_{c,w}$$

Jis folder ka koi training SMS nahi wo kabhi nahi chuna jaata. Koi word na bache to sirf folder ke hisse faisla karte hain.

**`sort_texts(texts, labels, K, alpha, new)` likho.** `texts` aur `new` strings ki lists hain aur `labels` mein folder numbers, `0` se `K - 1`. **Har naye SMS ke liye teen cheezein return karo:** chuna folder, uska score (natural logs), aur uske kitne words chhode gaye, repeat samet. Sabse bade se `0.000000001` ke andar wale scores barabar, tab **sabse chhota** folder number.
