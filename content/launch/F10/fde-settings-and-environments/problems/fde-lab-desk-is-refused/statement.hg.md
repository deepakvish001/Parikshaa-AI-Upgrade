Pollachi ke hospital mein patients ke records wala page sirf building ke andar ki machines khol sakti hain, isliye settings mein allowed addresses ki list hai. Lab desk par Mr. Selvam ko mana kar diya jaata hai, jabki unki machine list mein hai. Wajah: unki call seedhe tumhare program tak nahi aati. Wo hospital ke ek ya do **proxies** se guzarti hai, aur tumhara program sirf aakhri proxy ka address dekhta hai.

Har proxy ek header ke **daayen sire par** wo address jodta hai jahan se use call aayi, commas se alag. Par caller apna khud ka header bhi bhej sakta hai, aur phir proxies usi mein jodte hain. Ek colleague ke jaldi wale repair ne sabse baayan address liya, aur do din tak bahar ka koi bhi aadmi header mein andar ka address likhkar records padh sakta tha.

**`check_caller(peer, header, proxies, allow)` likho.** `peer` wo address hai jisne tumhare program ko seedhe call kiya, `header` header ka text hai ya `null`, `proxies` hospital ke apne proxies ki list hai, aur `allow` allow list.

Client dhoondho:

1. `peer` `proxies` mein se nahi hai to client `peer` hai. Tab header ki koi keemat nahi.
2. Warna header ko commas par kaato aur uske hisson par **daayen** se chalo. Hisse ke aas paas ke spaces nahi ginte. Jo hissa `proxies` mein se hai: baayen aage badho. Pehla doosra hissa client hai, agar wo address hai.
3. Wo hissa address nahi hai, ya koi hissa nahi bacha, ya header hai hi nahi, to client pata nahi: `null`.

**Address** 0 se 255 tak ke chaar poore numbers hain, digits `0` se `9` mein, aage faaltu zero ke bina, `.` se jude hue. Kuch servers header mein aur `peer` mein uske aage `::ffff:` likhte hain; `::ffff:10.4.2.7` wahi address hai jo `10.4.2.7`.

`allow` ki entry ek address hai, ya `/n` ke saath address. Address 32 bits ka hai, har number ke 8; `/n` ka matlab hai ki **pehle `n` bits** same hone chahiye, aur entry ke baaki bits se fark nahi padta: `10.4.2.7/24` har `10.4.2.x` ke liye chalta hai.

`{"client": …, "ok": …}` return karo: client bina `::ffff:` ke likha hua, ya `null`, aur kya koi entry use allow karti hai. Jo client pata nahi, wo kabhi allowed nahi.
