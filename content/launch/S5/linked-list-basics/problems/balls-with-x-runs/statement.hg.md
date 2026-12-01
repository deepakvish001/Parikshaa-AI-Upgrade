Inter-hostel cricket match me Ishaan score loose cards par rakhta hai: har ball ke liye ek card. Card par us ball ke runs hote hain aur **agli** ball ke card ka number. Match ke baad cards box me mil-jul gaye, par links abhi bhi kram dete hain: card `h` ball 1 hai, wo jis card ko point karta hai wo ball 2 hai, aur aise hi aage.

Coach Rathore ek number `x` ke baare me poochte hain. **Har innings ke liye print karo ki kitni balls par theek `x` runs bane, aur phir unke ball numbers** (ball 1 innings ki pehli ball hai). Agar kisi ball par `x` runs nahi bane, to sirf `0` print karo.

Cards arrays ke roop me di gayi ek singly linked list hain: card `i` ek node hai jiski value `run[i]` hai aur agla node `next[i]`, aur `0` `nullptr` / `null` ka kaam karta hai. Ek function `findAll(run, next, h, x)` likho (Python aur C me: `find_all`) jo list par `h` se chale aur saare milte nodes ki positions lautaye. Tum pehle arrays se asli nodes bhi bana sakte ho.

> **Note:** Card number sirf ek label hai. Card `1` ball `4` ho sakta hai. Coach ko **ball numbers** chahiye: list me positions, head par `1` se gini hui.
