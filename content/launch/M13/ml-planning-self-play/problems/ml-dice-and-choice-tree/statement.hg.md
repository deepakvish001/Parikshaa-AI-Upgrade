Zoya Ludo khelti hai aur kuch chaalein aage tak sochna chahti hai. Jo kuch ho sakta hai, use wo ek tree ki tarah banati hai. Jagah `0` abhi ka pal hai, aur baaki har jagah `i` apne se pehle wali jagah `parent[i]` ke neeche lagi hai. Number `kind[i]` batata hai ki us jagah kya hota hai:

- `0`: tree yahan **khatam** hota hai. `points[i]` batata hai ki ye ant Zoya ke liye kitna achha hai; ye negative bhi ho sakta hai.
- `1`: **Zoya** neeche ki jagahon mein se ek chunti hai. Wo apne liye sabse achhi leti hai.
- `2`: **rival** chunta hai. Rival wo jagah leta hai jo Zoya ke liye sabse buri ho.
- `3`: **dice** chunta hai. Neeche ki jagah `c` ka chance `weight[c]` ke anupaat mein hai.

Yaani dice wali jagah ki keemat neeche ki jagahon ka weighted mean hai:

$$V(i) = \frac{\sum_{c} w_c \cdot V(c)}{\sum_{c} w_c}$$

Yahan $c$ jagah $i$ ke theek neeche ki jagahon par chalta hai, $w_c$ `weight[c]` hai aur $V(c)$ jagah $c$ ki keemat. Weights poore numbers hain, jaise kitne faces wahan le jaate hain. Unka jod 6 hona zaroori nahi.

**`best_turn(parent, kind, weight, points)` likho.** Chaaron `n` lambai ke 1-D arrays hain. Jagah `0` ki keemat aur wo jagah return karo jahan Zoya ko abhi jaana chahiye. Jin keematon mein zyada se zyada `1e-9` ka farq ho, wo barabar maani jaati hain, aur barabar achhi jagahon mein se wo **sabse chhota number** leti hai. Agar jagah `0` par chunna Zoya ka kaam nahi hai, to jagah ke liye `-1` return karo.

Jahan tree khatam nahi hota wahan `points` ka koi matlab nahi, aur jo jagah dice ke theek neeche nahi hai uske `weight` ka koi matlab nahi.
