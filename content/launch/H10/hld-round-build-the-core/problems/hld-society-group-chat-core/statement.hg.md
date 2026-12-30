**Ek class `Chat` likho, ek housing society ke group chat ka core: numbers dena, fan-out, chhoote hue messages aur unread counts.**

Program ek `Chat(push)` banata hai. Phone par bhejne ke liye `push(user, group, number, text)` call karo. Push kho sakta hai; pahunchne ki khabar sirf `got` deta hai.

**Groups**

- `join(group, user)` aur `leave(group, user)`. Group banane ki zaroorat nahi. Pehle se andar hone par join, ya andar na hone par leave, kuch nahi badalta.
- Member sirf wahi messages dekhta hai jo uske sabse naye `join` ke baad post hue. Phir se join karne par marks naye lagte hain.
- `post(group, user, id, text)` message ka number lautata hai: har group me 1, 2, 3 aage isi tarah; saare members chale jaayein tab bhi ginti dobara 1 se shuru nahi hoti. Jo user abhi group me nahi hai use 0 milta hai aur kuch nahi badalta. Agar wahi user usi group me usi `id` se pehle post kar chuka hai, chahe beech me leave karke phir join kiya ho, to ye retry hai: purana number lautao, kuch save ya push mat karo.
- Naya message turant har doosre online member ko push hota hai. Bhejne wale ko uska apna message kabhi nahi jaata.

**Phones**

- Sab offline shuru karte hain. `online(user)` aur `offline(user)` ise badalte hain.
- `online` us user ko chhoote hue messages bhi push karta hai: uske har group me doosron ke wo saare messages jinka number uske **got mark** se bada hai, chahe wo pehle push ho chuke hon. Groups alphabetical order me, numbers badhte hue. Ye har `online` par hota hai, chahe user pehle se online ho.

**Marks.** Har group me har member ka ek got mark aur ek read mark hota hai. `join` dono ko us pal ke group ke aakhri number par rakhta hai (koi na ho to 0).

- `got(user, group, number)` got mark ko `number` tak badhata hai.
- `read(user, group, number)` read mark aur got mark dono ko `number` tak badhata hai.
- Chhota number mark ko kabhi neeche nahi le jaata. Group ke aakhri number se bada number aakhri number maana jaata hai. User us group me nahi hai to uske `got` aur `read` se kuch nahi badalta.

`unread(user)` group se ginti ka ek dict lautata hai: read mark se upar doosron ke messages, har us group ke liye jisme user abhi hai. 0 wale groups chhod do. User ke apne posts kabhi nahi gine jaate, aur post karne se koi mark nahi hilta.

**Java, C++ aur JavaScript me.**

- Java: `push` ek object hai jisme ek hi method hai: `push.send(user, group, number, text)` call karo. C++ aur JavaScript me wo function hai, jaisa statement me hai; JavaScript ka starter use `this.push` me rakhta hai.
- `unread` group se ginti deta hai: Java me `Map`, C++ me `map`, aur JavaScript me object, jaise `{ lift: 1 }`. Khali ka matlab hai ki kuch unread nahi hai.
