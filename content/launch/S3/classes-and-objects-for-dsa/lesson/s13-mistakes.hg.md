**"Java me `Point b = a;` copy hai."** Ye usi object ka dusra naam hai; `b.x` badlo aur `a.x` badal jaata hai. `Point cur = start;` jo `start` ko bhi khiska de, yahi aam misaal hai. Copy `new Point(a.x, a.y)` se banao.

**"C++ me copy muft hai, to value se bhejta hoon."** `f(vector<Edge> e)` har call par har edge copy karta hai, aur O(n) ko O(n · q) bana deta hai. `const vector<Edge>&` likho.

**"`operator<` me `<=` theek hai."** Ye strict niyam todta hai, aur `std::sort` ka behaviour undefined ho jaata hai: galat kram, crash ya kabhi na khatam hone wala loop.

**"`return x - o.x;` chhota sa `compareTo` hai."** ±2 · 10^9 ke paas ki values par ye overflow karke kram ulat deta hai. `Integer.compare` use karo.

**"`a == b` check karta hai ki 2 Java points barabar hain."** Ye ek hi object hone ki jaanch karta hai. `hashCode` ke saath `equals` override karo, ya record use karo.

**"Static field har object ka hota hai."** Class ki 1 copy hoti hai. Test cases ke beech isse ginti karo to reset khud karna hoga.
