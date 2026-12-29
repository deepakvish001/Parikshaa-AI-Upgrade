Tree par diya le jaane wale game me jeetne wali moves gino.

- Temple stone `1` par hai. Stone `i > 1` ka parent `p[i] < i` ek step paas hai. Stone ki **depth** stone `1` se steps ki ginti hai.
- Stone `i` par `a[i]` diye hain.
- Do players baari baari chalte hain. Ek turn me kam se kam `d` depth wala **ek** stone chuno, uske **ek ya zyada** diye utha kar temple ki taraf **theek `d` steps** le jao aur wahin chhod do. Baad me wo dobara uthaye ja sakte hain.
- Jiske paas koi move nahi wo haarta hai. Dono sabse achha khelte hain.

Move ek pair (stone, diyon ki ginti) hai. **Pehle player ki wo moves gino jinke baad doosra jeet na sake.** Pehla waise bhi haarta ho to ginti `0` hai.

Function `countWinningMoves(n, d, p, a)` likho (Python aur C me: `count_winning_moves`).
