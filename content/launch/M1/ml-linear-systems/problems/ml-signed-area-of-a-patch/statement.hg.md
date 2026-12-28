Ek darzi chaar kinaron wala patch kaatta hai. Ek kone se nikle do arrows uske do kinare hain: $(a, b)$ aur $(c, d)$. Uska **sign wala area** hai

$$\det \begin{pmatrix} a & b \\ c & d \end{pmatrix} = a d - b c$$

Doosra arrow pehle se baayein mude to ye positive hai, daayein mude to negative, aur dono ek hi line par hon to 0. `n` arrows, har ek mein `n` numbers, ho to yahi baat sign wala volume deti hai. Teen baatein ise tay karti hain:

- jis table mein numbers sirf diagonal par aur upar hon, uska sign wala volume diagonal ka product hai;
- do rows jagah badlein to sign palat jaata hai;
- ek row ka koi guna doosri row se ghatao to kuch nahi badalta.

Bade `n` par ye number float mein nahi samata, isliye hum uska sign aur uske size ka natural log maangte hain.

**`patch_size(A)` likho.** `A` ek `n × n` float array hai, har row mein ek arrow. Do numbers return karo: sign (`1`, `-1` ya `0`) aur $\ln |\det A|$. Chapta patch, jiska sign wala volume 0 hai, uske liye `0` aur `0.0` return karo. NumPy ke taiyaar calls ki ijaazat hai, par chapte patch pakadna tumhara kaam hai. Input ko mat badalna.

Rounding asli 0 ko `1e-15` jaisa bana sakti hai. Isliye jis number se divide karna ho, uska size `A` ke sabse bade size ke $10^{-9}$ guna ya kam ho to use 0 maano. Agar har baar milne wala sabse bada number divisor lo, to koi test is seema ke paas nahi aata.
