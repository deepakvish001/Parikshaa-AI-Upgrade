**"`int x = st.pop();` top deta hai."** C++ me `pop()` `void` lautata hai, to ye compile nahi hota. `int x = st.top(); st.pop();` likho.

**"C++ `priority_queue` sabse chhota pehle deti hai."** Ye sabse bada deti hai; Java ki sabse chhota. 2 ke beech laaya gaya code aksar theek yahin tootta hai.

**"`(a, b) -> b - a` ek theek max-heap comparator hai."** Sirf chhoti values ke liye. `Integer.compare(b, a)` use karo.

**"`java.util.Stack` Java ka stack hai."** Ye ek synchronized `Vector` hai. `ArrayDeque` use karo.

**"Khaali stack par `top()` exception phenkta hai."** C++ me ye undefined behaviour hai. Pehle `empty()` check karo.

**"Heap barabar elements ko aane ke kram me rakhta hai."** Ye stable nahi hai. Comparator me tie-break jodo, jaise id.

**"Java me `pq.remove(x)` O(log n) hai."** x dhoondhna linear search hai: O(n).
