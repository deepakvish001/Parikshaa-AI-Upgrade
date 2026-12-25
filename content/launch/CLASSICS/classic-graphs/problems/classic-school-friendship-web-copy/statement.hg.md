Ek school project ke liye apna dosti ka jaal banata hai. Har student ek **node** hai jiske paas number `val` hai aur dost nodes ki list `neighbors`. Dosti dono taraf hoti hai, aur har koi kisi dosti ki chain se student `1` se juda hai. Class is jaal par experiment karna chahti hai, par original safe rehna chahiye.

Tumhe student `1` ka node milta hai. **Poore jaal ki deep copy return karo**: bilkul naye nodes, wahi numbers aur wahi dostiyan, aur student `1` ka naya node return karo. Tumhari copy ka koi node original node na ho, aur kisi original node ko point bhi na kare.

Function `cloneGraph(node)` likho (Python aur C me: `clone_graph`). Jaal banane, copy check karne aur print karne wala code pehle se diya hua hai.
