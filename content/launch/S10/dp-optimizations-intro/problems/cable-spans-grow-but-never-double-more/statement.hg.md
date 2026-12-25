Ek pahadi ridge par `n` khambe hain. Khamba `i` ridge ke shuru se `x[i]` metre par hai, aur ye list strictly increasing hai. Cable ko khambe `i` par baandhne se `v[i]` points milte hain, jo negative bhi ho sakte hain.

Cable ka route khambe `1` se shuru hota hai aur aage badhta hai, khambe se khambe par. Wo kisi bhi khambe par ruk sakta hai. Route par lagataar do khambon ke beech ki doori ek **span** hai. Pehla span kitna bhi lamba ho sakta hai. Har agla span **pichhle span jitna ya usse lamba, aur usse zyada se zyada dugna** hona chahiye.

**Saare routes me sabse bada points ka total batao.** Sirf khambe `1` wala route allowed hai, aur khamba `1` hamesha gina jaata hai.

Function `bestRoute(n, x, v)` likho (Python aur C me: `best_route`).
