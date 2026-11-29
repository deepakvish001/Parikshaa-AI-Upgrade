**C++.** `struct` aur `class` me sirf 1 farq hai: `struct` me members by default **public** hote hain, `class` me **private**. Dono me constructors, methods aur operators ho sakte hain. Aam aadat: Edge aur Point jaise saade data ke liye `struct`, aur `class` tab jab methods chhupe data ki raksha karein.

Jis struct ka apna constructor nahi, use braces se fields ke kram me bhar sakte ho. Ise **aggregate initialization** kehte hain:

```cpp
struct Edge { int u, v, w; };                     // public by default
Edge e{0, 1, 4};                                  // u = 0, v = 1, w = 4
vector<Edge> edges = {{0, 1, 4}, {1, 2, 7}};      // a whole list at once
```

**Java.** Yahan `struct` nahi hota; saara code kisi class ke andar rehta hai. Chhote data ke liye Java 16 ne **record** joda:

```java
record Edge(int u, int v, int w) {}               // Java 16+
Edge e = new Edge(0, 1, 4);
int weight = e.w();                               // accessor, not e.w
```

Wo 1 line constructor, accessors `u()`, `v()` aur `w()`, aur bane-banaye `equals`, `hashCode` aur `toString` deti hai. Iske fields **final** hain, to record kabhi nahi badalta.

> **Note:** Record Edge ke liye theek hai. Node jiska `next` badalta hai, ya Point jise tum khiskaate ho, use aam class chahiye.
