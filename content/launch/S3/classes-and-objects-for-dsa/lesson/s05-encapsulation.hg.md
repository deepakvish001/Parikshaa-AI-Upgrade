**Encapsulation** ka matlab: data **private** rakho aur bahar ko use sirf **public** methods se badalne do, jo type ke niyamon ki raksha karte hain.

Stack ka niyam hai ki `size` items se mel khaaye aur khaali stack kabhi pop na ho. Data public hai to program ki koi bhi line ise tod sakti hai. Private hai to sirf stack ke apne methods use chhoote hain, to bug sirf 1 jagah ho sakta hai.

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

Java me field `private ArrayList<Integer> items` hai aur methods `public`. Dono me bahar se `s.items.clear()` ab compile nahi hota.

Chhote contest solution me public `struct Edge` bilkul theek hai. Encapsulation us code me kaam aata hai jo tum dobara use karte ho, jaise disjoint set union ya segment tree, aur interviews me.
