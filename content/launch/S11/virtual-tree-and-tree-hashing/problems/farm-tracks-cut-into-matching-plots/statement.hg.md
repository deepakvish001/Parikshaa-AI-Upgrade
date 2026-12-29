`n` junctions ek tree banate hain jiska root junction `1`, seed depot, hai; har junction `i ≥ 2` ka track junction `p_i < i` tak jaata hai. Kuch tracks band karo taaki junctions `k` jude hue plots me bant jaayein jo sab **match** karte hon. **Har wo `k` nikaalo jiske liye ye ho sakta hai.** `k = 1` matlab koi track band nahi.

- Plot ka **gate** uska depot ke sabse paas wala junction hai.
- Do plots match karte hain agar unke junctions ki ek-se-ek jodiyan aise ban sakein ki gate, gate ke saath jaaye, aur ek plot me do junctions tabhi jude hon jab unke partners doosre me jude hon.
- Shaakhon ka order aur junction numbers matter nahi karte.

Function `plotCounts(n, parent)` likho (Python aur C me: `plot_counts`) jo `k` ki values badhte order me lautaye.
