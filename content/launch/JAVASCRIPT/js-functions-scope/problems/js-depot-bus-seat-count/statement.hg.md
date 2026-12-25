Depot ki ek bus mein seats ki ginti fixed hai, aur us par baithe logon ki ginti badalti rehti hai.

**Do naam aur do functions declare karo.**
- `SEATS`: number `capacity` (pehle se read ho chuka hai). Ise nayi value dena namumkin hona chahiye.
- `onBoard`: bus par logon ki ginti, shuru mein `0`. Ise nayi value dena mumkin hona chahiye.
- `board(k)`: agar saare `k` log aa sakte hain to wo chadh jaate hain aur ye `true` return karta hai. Warna koi nahi chadhta aur ye `false` return karta hai.
- `leave(k)`: `k` log utarte hain. Agar bus par `k` se kam log hain to saare utar jaate hain.

Aapke code ke aas paas ka program likha hua hai. Bus jab depot lautti hai to wo khud `onBoard = 0` karta hai. Bilkul aakhir mein wo `SEATS` badalne ki koshish karta hai aur `locked` print karta hai agar JavaScript mana kare, warna `open`.
