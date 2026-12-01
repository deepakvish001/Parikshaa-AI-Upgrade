Ganesh Utsav ke liye Pune ki ek gali ki pandal committee prasad ki line ke liye number wale tokens baantti hai. Stamp kit purana hai: sirf do digit stamps abhi chalte hain, `d1` aur `d2`. To token number me **sirf yahi do digits** ho sakte hain, jitni baar chahiye. Jaise, digits 3 aur 7 ke saath badhte kram me tokens `3, 7, 33, 37, 73, 77, 333, …` hain.

Committee ke `t` sawaal hain. **Har sawaal `k` ke liye wo `k`-th sabse chhota number print karo jiske saare digits `d1` ya `d2` hain.**

Queue use karo. Function `buildTokens(a, b, m)` likho (Python aur C me: `build_tokens`), jahan `a < b` do digits hain, jo `m` sabse chhote token numbers badhte kram me lautata hai. Dhyaan do ki input me digits kisi bhi kram me aa sakte hain.

Jawab tezi se badhte hain: 100000-va token 16 digits ka hai. 64-bit integers lo (JavaScript me, jahan numbers sirf `2^53` tak exact hain, strings lo).
