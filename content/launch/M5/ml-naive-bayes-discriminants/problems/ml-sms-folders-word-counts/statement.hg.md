Ek app ko raw SMS text `K` folders mein daalna hai, un SMS se seekh kar jinhe log pehle hi sort kar chuke hain. Is baar jo word teen baar aata hai wo teen baar gina jaata hai.

**Words.** Text ko lower case karo. Word matlab `a` se `z` aur `0` se `9` wale characters ka sabse lamba lagataar tukda; baaki sab sirf words ko alag karta hai. Isliye `Don't PAY-pay` mein words `don`, `t`, `pay`, `pay` hain.

**Seekhna.** Vocabulary training SMS ke alag alag words ka set hai, aur $V$ uska size hai. Folder $c$ mein $m_{c,w}$ ye hai ki word $w$ kul kitni baar aata hai, $M_c$ uske saare words ki ginti, aur $n_c$ uske SMS ki ginti. Kul $n$ training SMS aur diye hue $\alpha$ ke saath:

$$p_{c,w} = \frac{m_{c,w} + \alpha}{M_c + \alpha V}$$

**Score.** Naye SMS ke liye folder $c$ ka score uske har word $w$ ke liye ek term jodta hai, repeat bhi gine jaate hain. Vocabulary ke bahar ke words har folder ke liye **chhod** diye jaate hain.

$$s_c = \log \frac{n_c}{n} + \sum_{w} \log p_{c,w}$$

Jis folder mein koi training SMS nahi hai wo kabhi nahi chuna jaata. Agar koi word na bache, to sirf folder ke hisse faisla karte hain.

**`sort_texts(texts, labels, K, alpha, new)` likho.** `texts` aur `new` strings ki lists hain aur `labels` mein folder numbers hain, `0` se `K - 1` tak. Har naye SMS ke liye teen cheezein return karo: chuna hua folder, uska score (natural log), aur uske kitne words chhode gaye, repeat bhi ginkar. Jo scores sabse bade se `0.000000001` ke andar hain wo barabar maane jaate hain, aur tab **sabse chhota** folder number jeetta hai.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
