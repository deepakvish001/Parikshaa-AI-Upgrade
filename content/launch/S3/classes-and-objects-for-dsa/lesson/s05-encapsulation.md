**Encapsulation** means: keep the data **private** and let the outside change it only through **public** methods, which guard the type's rules.

A stack's rule is that `size` matches the items and you never pop an empty stack. If the data is public, any line in the program can break that. If it is private, only the stack's own methods touch it, so a bug can only be in 1 place.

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

In Java the field is `private ArrayList<Integer> items` and the methods `public`. In both, `s.items.clear()` from outside no longer compiles.

In a short contest solution, a public `struct Edge` is fine. Encapsulation pays off in code you reuse, like a disjoint set union or a segment tree, and in interviews.
