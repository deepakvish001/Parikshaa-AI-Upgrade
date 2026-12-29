Tumhe numbers, `+`, `-` aur brackets wali expression `s` di hai. **Zyada se zyada ek sign badlo, `+` ko `-` ya `-` ko `+`, aur expression ki sabse badi value print karo.**

Kuch na badalna bhi allowed hai. Numbers aur brackets waise hi rehte hain. Bracket ke pehle `-` andar ki har cheez ghata deta hai: `1-(2-(3-4))` matlab `1 - (2 - (3 - 4)) = 1 - 3 = -2`. Yahan aakhri `-` badalne se `1-(2-(3+4)) = 1 - (2 - 7) = 6` milta hai, jo sabse achha hai.

Line ke rules:

- sirf digits aur `+ - ( )`, koi space nahi;
- number me 1 se 10 digits, aage zero nahi (par khud `0` allowed hai), aur zyada se zyada `10^9`;
- har `+` ya `-` do hisson ke **beech** hota hai: shuru me ya `(` ke turant baad koi sign nahi;
- brackets kabhi khaali nahi, aur har `(` ka `)` hota hai.

`bestAfterOneFlip(s)` function likho (Python aur C me: `best_after_one_flip`) jo wo sabse badi value lautaaye. Line me `200000` characters aur `100000` signs ho sakte hain, isliye har badlaav try karke poori line dobara nikaalna bahut slow hai. Brackets `100000` gehre ho sakte hain.
