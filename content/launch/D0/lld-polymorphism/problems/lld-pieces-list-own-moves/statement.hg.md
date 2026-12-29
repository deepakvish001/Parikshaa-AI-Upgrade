**`Cart`, `Frog` aur `Board` classes likho**, ek chhote game ke liye jisme har mohra apni chaalein khud jaanta hai.

`Piece` interface diya hua hai. `side()` mohre ka paksh return karta hai, `red` ya `blue`. `moves(board, row, col)` wo cells return karta hai jahan mohra us cell par khada hokar ja sakta hai, kisi bhi kram mein. Cell row aur column ki jodi hai: Python mein tuple, Java mein `int[]{row, col}`, C++ mein `pair`, JavaScript mein `[row, col]`.

`Board(rows, cols)` pehle khaali hota hai. Rows aur columns `1` se gine jaate hain.

- `put(piece, row, col)`: `true` jab mohra ab wahan khada hai; `false` jab cell bahar ho ya bhari ho.
- `at(row, col)`: wahan ka mohra, ya null (Python mein `None`) jab cell khaali ho ya bahar ho.
- `canLand(side, row, col)`: `true` jab cell andar ho aur us par is paksh ka mohra na ho.
- `moves(row, col)`: wahan ka mohra kin cells par ja sakta hai, **row se, phir column se sorted**. Wahan mohra na ho to khaali list.
- `move(row, col, toRow, toCol)`: jab `moves(row, col)` mein target ho, to mohra wahan jaata hai, us par khada doosre paksh ka mohra board se hat jaata hai, aur jawab `true` hai. Warna kuch nahi badalta aur jawab `false` hai.

Mohre:

- `Cart(side, reach)`: seedha upar, neeche, baayein ya daayein jaata hai, `1` se `reach` cells tak. Doosre paksh ke mohre par utar sakta hai, par kisi mohre ke upar se nikal nahi sakta.
- `Frog(side)`: theek `2` cells upar, neeche, baayein ya daayein koodta hai. Beech mein kya hai, usse fark nahi padta.

Dono wahin ja sakte hain jahan `canLand` haan kahe. Baari ka koi niyam nahi.

Program ke paas apna ek mohra hai, `Sparrow`, jo `canLand` istemal karta hai. Isliye `Board` ye na pooche ki mohra kis class ka hai.

Python mein method ka naam `can_land` hai.
