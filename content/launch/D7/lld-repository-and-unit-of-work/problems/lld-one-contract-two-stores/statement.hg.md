**`MapRepository`, `LogRepository` aur `RepositoryContract` classes likho**: mess members ke balance ke do stores jo ek jaisa chalte hain, aur ek test jo aise har store ko paas karna hai.

`MemberRepository` interface diya hua hai:

- `save(name, balance)` balance rakhta hai; jaane hue naam ko naya balance milta hai.
- `find(name)` balance deta hai, ya `-1` jab naam wahan na ho.
- `remove(name)` true deta hai, ya false jab naam wahan na ho.
- `names()` jo naam wahan hain unhe alphabetical kram mein deta hai.

`MapRepository()` sab kuch memory mein rakhti hai.

`LogRepository(log)` us `Log` mein likhti hai jo program deta hai. Log sirf badhta hai: `append(line)` ek line jodta hai, `lines()` saari lines deta hai. Har `save` `+ name balance` jodta hai, true dene wala har `remove` `- name` jodta hai; aur kuch nahi juda jaata. **Repository bante waqt log mein pehle se lines ho sakti hain**: wo apne kram mein gini jaati hain.

`RepositoryContract()` ka ek method hai, `firstBroken(repository)`. Use khaali repository milti hai, wo apne chune hue naamon se use call karta hai, aur is kram mein pehla toota hua rule deta hai, ya `ok`:

1. `unknown`: jo naam kabhi save nahi hua, uske liye `find` `-1` deta hai aur `remove` false.
2. `replace`: ek naam ke do save ke baad `find` doosra balance deta hai.
3. `remove`: save kiya naam nikaalne par true milta hai, aur phir naam `find` aur `names` dono se gaya.
4. `order`: `names()` alphabetical hai, save ka kram jo bhi ho, har naam ek baar.

Program tumhare contract ko aise stores bhi deta hai jinme ek ek galti hai. Wo unhe tumhari `MapRepository` ko extend karke banata hai.

Python mein method `first_broken` hai.
