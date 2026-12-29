**Screen `1` se shuru karke zyada se zyada kitne coins save ho sakte hain, batao.** Agar screen `1` se koi Finish screen reach nahi hoti, to `-1` print karo.

- `n` screens hain, number `1` se. Screen `i` par `coin[i]` coins hain.
- `m` one-way links hain: link `u v` se screen `u` se screen `v` par ja sakte ho.
- Screen par aana aur link use karna jitni baar chaho kar sakte ho, par screen ke coins **sirf pehli visit par** milte hain.
- Kuch screens par **Finish** button hai. Coins tabhi save hote hain jab tum ise dabao, isliye tumhara walk **inme se kisi screen par khatam hona chahiye**.
- Finish screen se bina button dabaye bhi guzar sakte ho.

Function `mostCoins(n, coin, finish, links)` likho (Python aur C me: `most_coins`).
