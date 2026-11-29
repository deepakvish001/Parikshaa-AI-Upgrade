`break` loop ko **turant** khatam karta hai: body ka baaki hissa chhoot jaata hai, aur program loop ke baad wali pehli line par jaata hai.

Udaharan 1 n ka 1 se bada sabse chhota divisor dhoondhta hai. Ye d = 2, 3, 4 try karta hai aur pehle aise d par rukta hai jo n ko baante. n = 91 ke liye:

| d | 91 % d | kya hota hai |
|---|---|---|
| 2 | 1 | aage chalo |
| 3 | 1 | aage chalo |
| 4 | 3 | aage chalo |
| 5 | 1 | aage chalo |
| 6 | 1 | aage chalo |
| 7 | 0 | `break` |

Ye 6 rounds ke baad 7 chhaapta hai, 90 ke baad nahi. Do baatein zaroori hain:

- `d` loop se **pehle** declare hua hai, isliye loop ke baad use chhaap sakte hain. `for (int d = 2; ...)` ke andar declare hua variable loop khatam hote hi gayab ho jaata hai.
- Agar n prime hai to koi `break` nahi hota. Loop normal tareeke se d = n par khatam hota hai, aur n chhapta hai, jo sahi hai.

Ek aam shakal hai `while (true)` jiske andar `break` ho: `break` hi bahar nikalne ka akela raasta hai. Ye tab theek hai jab rukne ka test body ke beech me ho, jaise hands-on task me.

`break` **sirf usi loop se nikalta hai jisme wo likha hai**. Loop ke andar loop ho to andar wale loop ka `break` sirf andar wala rokta hai. Loop ke andar loop agla chapter hai.
