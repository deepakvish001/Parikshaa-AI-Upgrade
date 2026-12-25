Ek coach paanch player lists `a`, `b`, `c`, `d`, `e` naam se ek `Map` `shelf` mein rakhta hai (naam se strings ka array). Do naam **bilkul usi ek array** ko point kar sakte hain, aur tab ek naam se hua change doosre se bhi dikhta hai.

**`runCommand(shelf, parts)` likho.** `parts` ek command hai jo words mein tooti hui hai:
- `same x y`: naam `x` ab usi array ko point karta hai jise `y` karta hai.
- `copy x y`: `x` ko `y` ke items wala naya array milta hai.
- `add x w`: `x` wale array ke ant mein `w` daalo.
- `cut x y i k`: `y` wale array se wo items hatao jo `splice(i, k)` hatata hai; `x` ko hate hue items ka naya array milta hai. `x` aur `y` barabar ho sakte hain.
- `join x y z`: `x` ko naya array milta hai: pehle `y` ke items, phir `z` ke. `y` aur `z` ke arrays jaise hain waise rehte hain.

Har command ke baad program `x` ki list ki length print karta hai. Ant mein wo har naam, usi array ko point karne wala pehla naam (`a` se `e` ke order mein), aur items print karta hai.
