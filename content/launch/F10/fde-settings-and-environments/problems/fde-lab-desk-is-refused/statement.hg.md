Proxies ke peeche caller ka asli address dhoondho, aur tay karo ki wo page khol sakta hai ya nahi.

Ek hospital mein patients ke records sirf building ke andar ki machines dekh sakti hain. Mr. Selvam ki machine list mein hai par mana ho jaati hai: unki call hospital ke **proxies** se guzarti hai, aur tumhara program sirf aakhri wala dekhta hai. Har proxy ek header ke **daayen sire par** wo address jodta hai jahan se use call aayi. Par caller apna header bhi bhej sakta hai, isliye uska baayan hissa jhooth ho sakta hai.

**`check_caller(peer, header, proxies, allow)` likho.** `peer` wo address hai jisne tumhare program ko seedhe call kiya. `header` header ka text hai, commas se alag addresses, ya `null`. `proxies` hospital ke apne proxies ki list hai, `allow` allowed entries ki.

Client dhoondho:

1. `peer` `proxies` mein se nahi hai to client `peer` hai. Header ko chhod do.
2. Warna header ko commas par kaato aur hisson par **daayen** se chalo, aas paas ke spaces ke bina. Jo hissa `proxies` mein se hai use chhod do. Pehla doosra hissa client hai, agar wo address hai.
3. Wo hissa address nahi hai, ya koi hissa nahi bacha, ya header hai hi nahi, to client `null` hai.

**Address** 0 se 255 tak ke chaar poore numbers hain, digits `0` se `9` mein, aage faaltu zero ke bina, `.` se jude hue. Header mein aur `peer` mein uske aage `::ffff:` ho sakta hai, sirf small letters mein; `::ffff:10.4.2.7` wahi address hai jo `10.4.2.7`.

`allow` ki entry ek address hai, ya `/n` ke saath address. Address 32 bits ka hai, har number ke 8. `/n` ka matlab hai ki sirf **pehle `n` bits** same hone chahiye: `10.4.2.7/24` har `10.4.2.x` ke liye chalta hai.

**`{"client": …, "ok": …}` return karo**: client bina `::ffff:` ke, ya `null`, aur kya koi entry use allow karti hai. Jo client pata nahi, wo kabhi allowed nahi.
