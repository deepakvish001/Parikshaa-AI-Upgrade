**Ek class `Shelves` likho jo library ki har kitaab ka shelf kai nodes par rakhe, aur kuch nodes band hon tab bhi use padh kar bataye.**

Program ek `Shelves(nodes, w, r)` banata hai. `nodes` node objects ki list hai; nodes ke number 0 se shuru hote hain. Har node ke paas do methods hain:

- `node.put(book, version, shelf)` copy rakhta hai aur `True` lautata hai. Jo node band hai wo kuch nahi rakhta aur `False` lautata hai.
- `node.get(book)` node ki copy `(version, shelf)` ki tarah lautata hai. Jo node chalu hai par jise kitaab kabhi mili hi nahi, wo `(0, "-")` lautata hai. Band node `None` lautata hai.

Jo node phir chalu hota hai uske paas purani copies bachi rehti hain. Ho sakta hai usse kuch writes chhoot gaye hon.

Ye methods likho:

- `write(book, version, shelf)`: har node par `put` call karo, har ek par bas ek baar. Kam se kam `w` nodes ne rakh liya to `True` lautao, warna `False`. Fail hue write ki copies wapas **nahi** li jaati. Program har write ko pichhle saare writes se bada version deta hai.
- `read(book, start)`: pehle node `start` par `get` call karo, phir agle numbers par; aakhri node ke baad node 0 aata hai. Sirf tab ruko jab `r` nodes jawab de dein, ya har node se ek baar pooch liya ho, chahe `r` jawab ab mil hi na sakein. `None` jawab nahi hai, par `(0, "-")` jawab hai. `r` jawab mil jaayein to sabse bade version wala pair lautao. Kam milein to `None` lautao.

Program nodes par tumhari calls ginta hai, isliye `read` me inse zyada calls mat karo. Kabhi `r + w` itna chhota hoga ki sabse naya shelf milna pakka nahi; tab bhi yahi niyam chalao.

**Java, C++ aur JavaScript me.**

- Java: `nodes` ek `List<Node>` hai. Pair `(version, shelf)` ek `Copy` hai, jise `copy.version()` aur `copy.shelf()` se padhte hain. `None` ki jagah `node.get` aur `read` dono `null` lautate hain.
- C++: `nodes` ek `vector<Node*>` hai, isliye `node->put(...)` aur `node->get(...)` call karo. Pair ek `Copy` hai jisme `version` aur `shelf` hain. `node->get` aur `read` ek `optional<Copy>` lautate hain; `None` yahan `nullopt` hai.
- JavaScript: pair ek array `[version, shelf]` hai, aur `None` yahan `null` hai.
