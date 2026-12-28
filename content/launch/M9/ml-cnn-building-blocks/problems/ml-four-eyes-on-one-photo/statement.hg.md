Ek exam centre mein har scan ki hui answer sheet **ek hi samay** chaar checkers ke paas jaati hai. Ek akele dots dekhta hai, ek chhote squares, ek bade squares, aur ek sirf aas paas ka sabse tez nishaan. Unke notes saath saath rakhe jaate hain. Network ka ek block bhi yahi kar sakta hai.

Scans `x` ka shape $(N, C, H, W)$ hai: scan, channel, row, column. Chaaron branches `x` hi padhti hain, aur sab size $H \times W$ rakhti hain:

1. 1 by 1 ke kernels `K1`,
2. 3 by 3 ke kernels `K3`, scan ke chaaron taraf zeros ki ek ring ke saath,
3. 5 by 5 ke kernels `K5`, zeros ki do rings ke saath,
4. pehle har jagah ke aas paas ki **3 by 3 window ka sabse bada number**, channel dar channel, phir 1 by 1 ke kernels `KP`. Scan ke bahar ki jagah window mein nahi aati, isliye wo kabhi nahi jeetti.

Kernels ka shape (output channels, $C$, rows, columns) hai aur wo ghumaye nahi jaate. Koi bias nahi hai. Har branch ke ant mein har number par $\max(0, v)$ lagta hai. Chaaron results channel axis par 1, 2, 3, 4 ke kram mein jode jaate hain. Branches ke output channels ki ginti alag ho sakti hai.

Baaki network `g` deta hai, yaani jude hue output ke hisaab se loss $L$ ka gradient, usi shape mein.

**`four_eyes(x, K1, K3, K5, KP, g)` likho.** Juda hua output aur $\partial L / \partial x$ return karo, jiska shape `x` jaisa hai. Inputs ko mat badalna. $v = 0$ par $\max(0, v)$ ka slope 0 hai. Agar sabse bada number window mein ek se zyada baar ho, to row ke kram mein **pehle** wale ko (upar ki row pehle, phir baayein se daayein) poora gradient milta hai.

Function `look(x, K)` starter mein taiyaar hai: wo kisi bhi odd size ke kernels chalata hai aur scan ka size wahi rakhta hai. Wapas ka raasta tum likhoge. Bade tests saare numbers par seedhe Python loops ke liye bahut dheeme hain. Saare numbers poore hain. Function ke aas paas ka program cases padhta hai aur result print karta hai.
