Gift dene ke saare tareeke list karo jisme koi khud ko ya apne roommate ko na de.

`n` dost `1` se `n` numbered hain. Har dost **theek ek** gift deta aur **theek ek** paata hai. Kuch ek aur dost ke saath room share karte hain (room me zyada se zyada do).

**Way** `p_1 p_2 … p_n` hai, jahan `p_i` ko dost `i` ka gift milta hai; har dost ek baar aata hai.

**Ways ki ginti, phir har way alag line par dictionary order me print karo** (pehle `p_1`, phir `p_2`, aur aise hi). Koi na ho to sirf `0`.

Jaise 4 dost aur 1, 2 roommates hon to dost 1 aur 2 ko 3 ya 4 ko dena hai, to ways hain `3 4 1 2`, `3 4 2 1`, `4 3 1 2`, `4 3 2 1`.

Recursive `giveFrom(i)` likho (Python aur C me: `give_from`) jo chune ki dost `i` ka gift kise mile, badhte order me, niyam todne wale ya gift pa chuke ko chhodkar, phir `i + 1` ke liye call kare. Saare `n` chun lein to way record karo.
