Many DSA tools do the same work whatever the type. A stack of numbers and a stack of names push and pop in exactly the same way. Finding the largest value works for `int`, `double` and `string`. Sorting needs only a way to compare 2 items.

Without help you would write `IntStack`, `StringStack` and `EdgeStack`: 3 copies of the same code, and every bug fixed 3 times. **Templates** (C++) and **generics** (Java) let you write the code once, with a **type parameter** `T`, and fill in the type when you use it.

You already use them every day: `vector<int>`, `map<string, int>`, `ArrayList<Integer>` and `sort` are all templates or generics. This chapter shows how to write your own, how to read the long C++ error a template can give, and the price Java pays for its design: `int` versus `Integer`, **boxing**, a null that crashes, extra memory, and a bug that catches many people once: `Integer a = 1000, b = 1000;` and then `a == b` is **false**.
