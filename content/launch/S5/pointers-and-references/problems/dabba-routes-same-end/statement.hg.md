`n` points `1` se `n` numbered hain. Point `i` ka area code `val[i]` hai aur wo dabba point `nxt[i]` ko deta hai; `0` matlab `i` **last stop** hai. Do dabbe points `x` aur `y` se shuru hokar arrows follow karke last stop tak jaate hain.

**Har test ke liye dono same last stop par khatam hon to `YES`, warna `NO` print karo.** "Same" matlab same **point number**, same area code nahi: do points ka code same ho sakta hai. Yaani nodes compare karo, jaise do Java references par `==`, unki values nahi.

Points arrays me nodes hain: `val[i]` node `i` ki value, aur `nxt[i]` uska arrow, `0` matlab null. Arrays par chal sakte ho ya asli nodes bana sakte ho.

`lastNode(start, nxt)` function likho (Python aur C me: `last_node`) jo `start` se pahuncha last stop lautaaye. Phir dono ko compare karo.

- Koi route loop nahi karta.
- Routes ki lambai alag ho sakti hai aur beech me jud sakte hain.
- `x` aur `y` same point ho sakte hain, aur start pehle se last stop ho sakta hai.
