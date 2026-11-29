**Encapsulation** ka matlab: data ko **private** rakho, aur bahar ki duniya ko use sirf **public** methods se badalne do. Phir methods type ke niyamon ki raksha karte hain.

Stack lo. Uska niyam seedha hai: `size` items ki ginti hai, aur pop tabhi kar sakte ho jab stack khaali na ho. Agar `items` aur `size` public hain, to kahin ki bhi koi line ye niyam tod sakti hai, aur tum poore program me bug dhoondhte ho. Agar private hain, to sirf stack ke apne methods unhe chhoote hain, aur bug sirf 1 jagah ho sakta hai.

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

Java me wahi class field ko `private ArrayList<Integer> items` aur methods ko `public` likhti hai. Dono bhashaon me ab bahar se `s.items.clear()` compile error hai, aur yahi to chahiye tha.

Contest coder ko iski kitni zaroorat hai? Sach kahein to public `struct Edge` wala 60 line ka solution bilkul theek hai. Encapsulation tab kaam aata hai jab code bada ho ya dobara use ho: disjoint set union, segment tree ya graph class jo tum har contest me copy karte ho, aur interviews me, jahan saaf public methods wali class dikhati hai ki tum design karte ho, sirf code nahi.

> **Note:** Aadat se har field par getter aur setter mat lagao. Jo setter kisi ko bhi koi bhi value likhne de, wo kisi cheez ki raksha nahi karta. Field ko private tab karo jab bachaane layak koi niyam ho.
