Stone `1` par ek mandir hai. Wahan se pattharon ke raaste tree ki tarah phailte hain: stone `i > 1` ka parent `p[i] < i` hai, jo mandir ke ek step paas hai. Stone ki **depth** stone `1` se uske steps ki ginti hai. Stone `i` par `a[i]` diye rakhe hain.

Do bhakt baari baari khelte hain. Ek baari me bhakt **ek** stone chunta hai jiski depth kam se kam `d` ho, uske **ek ya zyada** diye uthata hai, aur unhe mandir ki taraf **theek `d` steps** le jaata hai aur us stone par rakh deta hai, jahan se baad ki kisi baari me unhe phir uthaya ja sakta hai. Jis bhakt ke paas koi move nahi wo haar jaata hai. Dono sabse achha khelte hain.

Move ek jodi (stone, diyon ki ginti) hai. **Gino ki pehla bhakt abhi kitne aise moves kar sakta hai jinke baad doosra bhakt jeet na sake.** Agar pehla bhakt waise bhi haarta hai to ginti `0` hai.

Function `countWinningMoves(n, d, p, a)` likho (Python aur C me: `count_winning_moves`).
