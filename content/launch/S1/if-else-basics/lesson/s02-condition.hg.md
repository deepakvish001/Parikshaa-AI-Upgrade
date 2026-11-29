**Condition** ek sawaal hai jiska jawab haan ya naa hai: `marks >= 33`, `n % 2 == 0`, `age < 12`. Program jab yahan pahunchta hai, jawab ya to **true** hota hai ya **false**.

Conditions upar ki table ke chhe **comparison operators** se banti hain. Do se sabse zyada galtiyan hoti hain:

- **`==` milaata hai, `=` value deta hai.** `x == 5` poochhta hai "kya x 5 hai?". `x = 5` x me 5 daalta hai. `if` ke andar `=` likhna purana bug hai (C++ aur Java note dekho).
- **`<` aur `<=` bilkul seema par alag hain.** 33 ke liye `marks > 33` jhooth hai; `marks >= 33` sach. Statement ke shabd padho: "kam se kam 33" matlab `>= 33`; "33 se zyada" matlab `> 33`.

Condition ki value `bool` / `boolean` hoti hai, isliye use rakh bhi sakte ho: `bool isEven = (n % 2 == 0);`.
