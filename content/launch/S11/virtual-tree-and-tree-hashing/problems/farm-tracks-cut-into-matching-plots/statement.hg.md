Ek cooperative farm me `n` junctions hain jo bina kisi ring ke tracks se jude hain. Junction `1` seed depot hai, aur har junction `i ≥ 2` ka ek track junction `p_i < i` tak jaata hai.

Cooperative kuch tracks band karna chahti hai taaki junctions `k` jude hue plots me bant jaayein jo sab **match** karte hon. Plot ka **gate** uska depot ke sabse paas wala junction hai. Do plots match karte hain agar unke junctions ki ek-se-ek jodiyan aise ban sakein ki gate, gate ke saath jaaye, aur ek plot me do junctions track se tabhi jude hon jab unke partners doosre plot me jude hon. Shaakhon ka order aur junction numbers matter nahi karte.

**Har wo `k` nikaalo jiske liye ye ho sakta hai.** `k = 1` matlab koi track band nahi.

Function `plotCounts(n, parent)` likho (Python aur C me: `plot_counts`) jo `k` ki values badhte order me lautaye.
