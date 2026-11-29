**Iterator** container ke andar ek position hai jo agle item par ja sakti hai. Har container ek deta hai, to 1 loop style sab ke liye chalti hai.

**C++.** `v.begin()` pehle item par point karta hai; `v.end()` aakhri ke theek **baad**, to loop tab tak chalta hai jab tak `it != v.end()`. `*it` item padhta hai aur `++it` aage badhta hai. Aksar range-for ye loop tumhare liye likh deta hai:

- `for (int x : v)` har item ko `x` me copy karta hai: numbers ke liye theek;
- `for (const auto& s : names)` bina copy ke padhta hai: strings ke liye ise lo;
- `for (auto& x : v) x *= 2;` items ko wahin badalta hai.

`auto` compiler ko type nikalne deta hai.

**Java.** `for (int x : list)` **for-each** loop hai; ye parde ke peeche list ka `Iterator` (`hasNext`, `next`) use karta hai, aur arrays par bhi chalta hai.

**Jaal: jis container par loop chal raha hai, uska size mat badlo.**

- **Java:** us list par for-each ke andar `list.add` ya `list.remove` aksar agle kadam par **ConcurrentModificationException** phenkta hai. Ye check sirf "best effort" hai: second-to-last item hatane se loop chupchaap khatam ho jaata hai aur aakhri item chhoot jaata hai, jo aur bura hai. `set(i, x)` theek hai.
- **C++:** koi exception nahi, sirf **undefined behaviour**. Block badhaane wala `push_back` har item ko khiskaata hai, to purane block me har iterator, pointer aur reference ab invalid hai. `erase` hataye gaye item aur uske baad ke iterators tod deta hai. Range-for iterators pakadta hai, to ye crash kar sakta hai, kachra print kar sakta hai, ya chalta hua dikh sakta hai.

Surakshit tareeke: iterator ka apna tool (`it = v.erase(it)`, `it.remove()`), 1-pass removal (`erase` + `remove_if`, ya `removeIf`), ya 1 list padh kar nayi likhna.

**Hal kiya udaharan 3: even numbers hatao.** 3 8 5 12 7 10 se dono tareeke 3 5 7 chhodte hain. Iterator loop worst case me O(n²) hai, kyunki har `erase` peeche ka hissa khiskaata hai; 1-pass tareeka O(n) hai.
