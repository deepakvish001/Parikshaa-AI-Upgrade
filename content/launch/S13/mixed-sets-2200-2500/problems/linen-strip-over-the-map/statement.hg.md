Ek purane khazane ke map par `n` dabe hue chests hain. Chest `i` ek point `(x_i, y_i)` hai aur usme `g_i` gold coins hain. Koi do chests ek hi point par nahi hain.

Tumhe map par linen ki ek seedhi patti bichhani hai, **kisi bhi** direction me. Patti apni direction me anant lambi hai, aur apne do parallel kinaron ke beech ki har cheez dhakti hai. Jo chest theek kinare par hai wo bhi dhaka hua hai. Dhake hue chests me kul kam se kam `W` coins hone chahiye.

**Patti ki sabse chhoti mumkin width nikaalo.** Width do kinaron ke beech ki doori hai, aur wo `0` bhi ho sakti hai: tab patti ek line hai. Width irrational ho sakti hai, isliye uska **square** fraction `p/q` ke roop me lowest terms me do.

Function `narrowestStrip(n, W, x, y, g)` likho (Python aur C me: `narrowest_strip`) jo `p` aur `q` lautaye.
