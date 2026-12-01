Chaaron udaharan apne idea ke paas hain:

**Udaharan 1** ("Constraints se type chunna" me): 50000 × 50000 metre ke khet ka area 2500000000 varg metre hai. Har bhuja `int` me aati hai, isliye inputs `int` me padhe jaate hain, aur guna C++ me `1LL *` aur Java me `(long)` se 64-bit banaya jaata hai. Iske bina Java -1794967296 chhaapti hai.

**Udaharan 2** ("Constraints se type chunna" me): teen tankhwaah, har ek 10^9 tak, diye gaye input ke liye 2999999999 banti hain. Yahan values khud seedhe 64-bit dabbon me padhi jaati hain, isliye har `+` 64-bit hai.

**Udaharan 3** ("Cast ki sahi jagah" me): 64-bit me 2147483647 + 1 se 2147483648 milta hai. `int` me Java -2147483648 chhaapti.

**Udaharan 4** (neeche dry run me): 100000 dino ke seconds. `perDay` `long long` / `long` hai, isliye `days * perDay` 64-bit me hota hai, chahe `days` `int` ho: jab operation ki do taraf alag types hon, to chhota pehle bada kiya jaata hai.

Har udaharan me ek value ko uske sabse chhote allowed number par badlo aur jaancho ki jawab ab bhi samajh me aata hai.
