**Encapsulation** means: keep the data **private**, and let the outside world change it only through **public** methods. The methods then guard the rules of the type.

Take a stack. Its rule is simple: `size` is the number of items, and you can only pop when it is not empty. If `items` and `size` are public, any line anywhere can break that rule, and you hunt the bug through the whole program. If they are private, only the stack's own methods touch them, and a bug can only be in 1 place.

```cpp
class IntStack {
    vector<int> items;                 // private: a class starts private
public:
    void push(int x) { items.push_back(x); }
    bool pop() {                       // refuses instead of crashing
        if (items.empty()) return false;
        items.pop_back();
        return true;
    }
    int top() const { return items.back(); }
    int size() const { return (int)items.size(); }
};
```

In Java the same class marks the field `private ArrayList<Integer> items` and the methods `public`. In both languages `s.items.clear()` from outside is now a compile error, which is the point.

How much does a contest coder need this? Honestly, a 60-line solution with a public `struct Edge` is fine. Encapsulation pays off when code grows or is reused: a disjoint set union, a segment tree or a graph class you copy into every contest, and in interviews, where a class with clear public methods shows that you design, not only code.

> **Note:** Do not wrap every field in a getter and a setter by habit. A setter that lets anyone write any value guards nothing. Make a field private when there is a rule to protect.
