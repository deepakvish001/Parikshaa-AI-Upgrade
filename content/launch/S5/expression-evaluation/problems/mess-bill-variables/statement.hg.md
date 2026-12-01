Rawat bhaiya Tagore Hostel ki mess chalate hain. Wo mahine ka bill ek notebook me rakhte hain jahan har line kisi total ko ek **naam** deti hai, jaise `rice=40*25`. Baad ki lines pehle likhe naam use kar sakti hain: `dal=rice-(3*25+10)`. Koi naam dobara bhi likha ja sakta hai, aur tab use nayi value milti hai: `rice=rice+dal*2` right side par `rice` ki purani value use karta hai aur phir use badal deta hai.

Tumhe notebook ki `m` lines order me milti hain. Har line `name=expression` hai, bina spaces ke. **Har line ke liye wo value print karo jo naam ko milti hai.**

Expression ke niyam:

- Isme numbers, naam, operators `+ - *` aur brackets `( )` hain.
- Number me 1 se 10 digits hain, aage zero nahi (par `0` khud allowed hai), aur wo zyada se zyada `10^9` hai.
- Naam me 1 se 10 lowercase letters hain. Right side par use hua har naam kisi pehle ki line me value pa chuka hai.
- `*` `+` aur `-` se pehle hota hai. Ek level ke operators left se right chalte hain, to `10-4-3` ka jawab `3` hai.
- Har operator ke dono taraf operand hai: unary minus nahi hai.
- Har bracket band hai. Brackets bahut gehre nested ho sakte hain (das hazaaron levels), isliye recursion mat use karo: stacks use karo.

Notebook ki har value (har naam ki value aur raaste ka har result) `-10^18` aur `10^18` ke beech hai. 64-bit integers lo (C++ aur C me `long long`, Java me `long`, JavaScript me `BigInt`).

Ek function `runLine(line, table)` likho (Python me: `run_line(line, table)`; C me: `run_line(line)`, table global arrays me rakh kar) jo ek line ki value nikaale, use naamon ki table me rakhe, aur lautaye.
