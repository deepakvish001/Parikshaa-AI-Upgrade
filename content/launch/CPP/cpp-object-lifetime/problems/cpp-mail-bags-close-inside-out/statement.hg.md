Class `Bag` likho: local object jo doosre bags ke andar khulta hai aur block khatam hone par totals batata hai. Room ka apna bag `office` hai.

Isme `Bag(const string& name, Bag* parent)` (`office` ka `parent` `nullptr`), ek letter ke liye `void put(long long grams)`, aur destructor hai.

- Constructor `+ name d` print karta hai; `d` depth hai: `office` ka `0`, warna parent se ek zyada.
- Destructor `- name letters grams open` print karta hai: is bag ke letters aur kul weight, **andar rahe saare bags milakar**, aur iske band hone ke baad khule bags ki ginti. Phir letters aur weight parent mein jaate hain.

Commands: `open name` aur `safe name` current bag ke andar bag kholte hain, `put w` letter daalta hai, `close` current block khatam karta hai, `alarm` throw karta hai. Exception sabse paas wale `safe` bag **samet** tak har bag band karta hai, aur us bag ke baaki commands skip hote hain. Safe bag na ho to din khatam, sab band. Ant mein khule bags bhi band hote hain.
