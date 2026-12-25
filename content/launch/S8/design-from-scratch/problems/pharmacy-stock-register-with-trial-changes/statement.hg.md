Hospital ki pharmacy har stock wali dawa ki quantity rakhti hai. Pharmacist aksar badlav aazmaati hai: wo ek **trial** kholti hai, edit karti hai, aur phir unhe rakhti hai ya cancel karti hai. Ek trial ke andar doosra trial khul sakta hai.

**Class `StockRegister` banao.**

- `set(med, qty)` dawa `med` ki quantity likhta hai.
- `remove(med)` dawa `med` ko register se kaat deta hai (na ho to kuch nahi hota).
- `get(med)` uski quantity lautata hai, ya `-1` agar wo register me nahi.
- `stocked()` batata hai register me kitni dawaayein hain.
- `begin()` naya trial kholta hai.
- `rollback()` **sabse naya khula** trial cancel karta hai: register theek waisa ho jaata hai jaisa uske `begin` par tha.
- `commit()` sabse naya khula trial band karke uske badlav rakhta hai. Ab wo bahar wale trial ke hain, to baad me uska rollback unhe bhi cancel karega.

`rollback` aur `commit` `1` lautate hain, ya `0` agar koi trial khula nahi. `set`, `remove` aur `begin` kuch nahi lautate. Program baaki operations ke jawab print karta hai.

C me functions `reg_set`, `reg_remove`, `reg_get`, `reg_stocked`, `reg_begin`, `reg_rollback`, `reg_commit` hain.
