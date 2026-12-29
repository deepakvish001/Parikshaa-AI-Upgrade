**`n` rows aur `m` columns wali tray par jitne zyada ho sakein utne L pieces rakho aur tray print karo.** Agar sabse zyada pieces rakhne ke kai tareeke hon, to koi bhi ek print karo.

Ek piece 4 squares dhakta hai: 3 squares ek seedhi line me, aur 1 aur square jo line ke ek **end** wale square ki side se laga hota hai. Piece ko ghuma sakte hain aur palat bhi sakte hain.

```
#..   ###   ##.   ..#
#..   #..   .#.   ###
##.   ...   .#.   ...
```

- Jitne chahe utne pieces hain.
- Har piece tray ke theek 4 squares dhake, aur koi do pieces ek hi square na dhakein.
- Squares khaali reh sakte hain.

Function `packTray(n, m)` likho (Python aur C me: `pack_tray`) jo tray lautaye.
