**`Inbox` aur `Newsletter` classes likho**, taaki jo bhi join kar chuka hai use har naya issue mile.

`Subscriber` interface diya hua hai. Usme ek method hai, `receive(issue)`: newsletter ise call karke issue deta hai, jo ek word hai.

- `Inbox()` ek subscriber hai jo apne issues rakhta hai.
  - `receive(issue)` issue ko rakhta hai. Wahi issue do baar aa sakta hai, tab do baar rakha jaata hai.
  - `received()` issues ko aane ke kram mein deta hai, ek nayi list mein. Program us list ko print karke khaali kar deta hai, aur inbox ka kuch khona nahi chahiye.
- `Newsletter()` shuru mein khaali hota hai.
  - `join(subscriber)` `true` deta hai. Ye subscriber pehle se andar ho to kuch nahi badalta aur `false` milta hai.
  - `leave(subscriber)` `true` deta hai. Ye subscriber andar na ho to `false` deta hai.
  - `publish(issue)` har subscriber par `receive(issue)` ek baar call karta hai, join karne ke kram mein, aur batata hai kitnon ko bataya.

Jo leave karke phir join kare wo kram mein sabse peeche khada hota hai. Baad mein join karne walon ko purane issues nahi bheje jaate.

Tumhari classes ke aas paas ke program ke paas apna ek subscriber hai, `Bell`, jo sirf bajta hai aur kuch nahi rakhta. Tumhara `Newsletter` use baaki sab ki tarah hi maane.
