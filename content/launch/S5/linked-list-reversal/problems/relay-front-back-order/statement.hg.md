Nilgiri Boys Hostel me sports day hai, aur har house ek lambi relay team bhejta hai. Coach Fernandes apne runners ko parchiyon ki ek chain par rakhte hain, sabse tez se sabse dheeme tak. `n` runners hain jinke numbers `1` se `n` tak hain. `h` sabse tez runner hai, aur har runner `i` ke liye, `next[i]` wo runner hai jo runner `i` se theek dheema hai, ya `0` agar runner `i` sabse dheema hai.

Coach nahi chahte ki do dheemi legs ek ke baad ek aayein. To naya daud ka kram hai: **sabse tez, phir sabse dheema, phir doosra sabse tez, phir doosra sabse dheema, aur aise hi**, jab tak har runner ko jagah na mil jaaye. Agar list ko sabse tez se sabse dheeme tak `L1, L2, …, Ln` kahein, to naya kram `L1, Ln, L2, Ln−1, L3, …` hai.

Jaise, agar list `1 2 3 4 5 6` hai, to naya kram `1 6 2 5 3 4` hai. Agar list `5 2 7 1 6 3 4` hai, to naya kram `5 4 2 3 7 6 1` hai.

Tumhe kai relay lists milti hain. **Har ek ke liye naye daud ke kram me runner numbers print karo.**

Ek function `reorderLine(nxt, head)` likho (Python aur C me: `reorder_line`) jo list ko **in place** naye kram me relink kare. Sabse tez runner pehla hi rehta hai, to head nahi badalta. Nayi list mat banao aur runners ko array me copy mat karo: links badlo, `O(1)` extra memory ke saath. Tum pointers ya references ke saath asli nodes bana sakte ho, ya array `nxt` jaise input deta hai waise use kar sakte ho, jahan `0` `nullptr` / `null` ka kaam karta hai.

> **Note:** Lists me `10^5` tak runners ho sakte hain. Har runner ke liye ek baar list ke ant tak chalna bahut dheema hai.
