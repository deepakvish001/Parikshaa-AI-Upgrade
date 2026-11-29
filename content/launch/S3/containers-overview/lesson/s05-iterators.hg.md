**Iterator** container ke andar ek position hai jo agle item par ja sakti hai. Har container ek deta hai, to 1 loop style sab ke liye chalti hai.

**C++.** `v.begin()` pehle item par point karta hai; `v.end()` aakhri item ke theek **baad** point karta hai, to loop tab tak chalta hai jab tak `it != v.end()`. `*it` item padhta hai aur `++it` aage badhta hai. Zyaadatar ye loop tum language se likhwaate ho:

- `for (int x : v)` har item ko `x` me copy karta hai: numbers ke liye theek;
- `for (const auto& s : names)` har item bina copy ke padhta hai: strings aur bade objects ke liye ise lo;
- `for (auto& x : v) x *= 2;` items ko wahin badalta hai.

`auto` compiler se type nikalne ko kehta hai, jo `vector<pair<int, int>>::iterator` likhne se bachata hai.

**Java.** `for (int x : list)` **for-each** loop hai; ye parde ke peeche list ka `Iterator` (`hasNext`, `next`) use karta hai. Ye har `Collection` ke liye chalta hai, aur arrays ke liye bhi.

**Jaal: jis container par for-each chal raha hai, uska size mat badlo.**

- **Java:** usi list par for-each ke andar `list.add` ya `list.remove` bulaane se aksar agle kadam par **ConcurrentModificationException** aata hai. Ye check "best effort" hai: jaise second-to-last item hatane se loop chupchaap jaldi khatam ho jaata hai aur aakhri item chhoot jaata hai, jo aur bura hai. `set(i, x)` se value badalna theek hai.
- **C++:** koi exception nahi, sirf **undefined behaviour**. Block badhaane wala `push_back` har item ko khiskaata hai, to purane block me har iterator, pointer aur reference ab chhodi hui memory par point karta hai. `erase` hataye gaye item aur uske baad ke iterators tod deta hai. Range-for iterators pakadta hai, to jis vector par loop chal raha hai usme `push_back` crash kar sakta hai, kachra print kar sakta hai, ya chalta hua dikh sakta hai.

Surakshit tareeke: iterator ka apna tool lo (C++ me `it = v.erase(it)`, Java me `it.remove()`), 1 pass me hatao (`erase` + `remove_if`, ya `removeIf`), ya 1 list padho aur nayi likho.

**Hal kiya udaharan 3: even numbers hatao.** 3 8 5 12 7 10 se dono tareeke 3 5 7 chhodte hain. Iterator loop worst case me O(n²) hai, kyunki har `erase` peeche ka hissa khiskaata hai; 1-pass tareeka O(n) hai.
