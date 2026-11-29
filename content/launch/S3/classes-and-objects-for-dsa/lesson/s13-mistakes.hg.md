**"Java me `Point b = a;` mujhe copy deta hai."** Ye tumhe usi object ka dusra naam deta hai. `b.x` badlo aur `a.x` bhi badal jaata hai. Java DSA code me objects ka ye sabse aam bug hai: `Point cur = start;` jo phir `start` ko bhi khiska deta hai. Asli copy `new Point(a.x, a.y)` se banao.

**"C++ me copy muft hai, to main value se bhejta hoon."** `int f(vector<Edge> e)` har call par har edge copy karta hai. Har query par ek baar bulaya jaaye to ye O(n) solution ko O(n · q) bana deta hai. `const vector<Edge>& e` likho.

**"`operator<` me `<=` theek hai, farq sirf barabari par padta hai."** Ye strict niyam tod deta hai. Tab `std::sort` ka behaviour undefined hai: galat kram, crash, ya kabhi na khatam hone wala loop. Sirf `<` use karo.

**"`return x - o.x;` chhota sa `compareTo` hai."** x = 2 · 10^9 aur o.x = −2 · 10^9 par fark `int` me fit nahi hota aur negative number ban jaata hai, to kram ulat jaata hai. `Integer.compare` use karo.

**"`a == b` check karta hai ki 2 Java points barabar hain."** Ye check karta hai ki kya wo ek hi object hain. 2 alag `new Point(1, 2)` objects par `==` false hai. `equals` override karo (aur uske saath `hashCode`), ya record use karo.

**"Meri nested class `static` ke bina theek hai."** `static main` ke andar `new Point(1, 2)` tab "non-static variable this cannot be referenced from a static context" ke saath fail hota hai. `static class Point` likho.

**"Static field har object ka hota hai."** Nahi: poori class ke liye 1 copy. Test cases ke beech static field se ginti karne ka matlab ye bhi hai ki use reset tumhe khud karna hoga.
