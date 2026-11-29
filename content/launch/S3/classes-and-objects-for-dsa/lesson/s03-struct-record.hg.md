**C++.** `struct` aur `class` ek hi cheez hain, bas 1 farq ke saath: `struct` ke andar sab kuch **public** hota hai jab tak tum alag na kaho, aur `class` ke andar sab kuch **private** hota hai jab tak tum alag na kaho. Dono me constructors, methods aur operators ho sakte hain.

Zyaadatar coders ki aadat: Edge aur Point jaise saade data ke liye `struct`, aur jab data ko methods ke peeche chhupana ho, jaise apna size khud sambhaalne wala stack, tab `class`.

Jis struct ka apna koi constructor nahi, use braces se bhar sakte ho, fields ke kram me. Ise **aggregate initialization** kehte hain:

```cpp
struct Edge { int u, v, w; };                     // public by default
Edge e{0, 1, 4};                                  // u = 0, v = 1, w = 4
vector<Edge> edges = {{0, 1, 4}, {1, 2, 7}};      // a whole list at once
```

**Java.** Java me `struct` nahi hota. Har code kisi class ke andar rehta hai. Chhote data ke liye Java 16 ne **record** joda:

```java
record Edge(int u, int v, int w) {}               // Java 16+
Edge e = new Edge(0, 1, 4);
int weight = e.w();                               // accessor, not e.w
```

1 line se constructor, accessors `u()`, `v()` aur `w()`, aur bane-banaye `equals`, `hashCode` aur `toString` mil jaate hain. Record ke fields **final** hote hain: ek baar ban gaya to record badal nahi sakta.

> **Note:** Record Edge ke liye theek hai, jo kabhi nahi badalta. Node jiska `next` link badalta hai, ya Point jise tum khiskaate ho, use aam class chahiye jiske fields me value daal sako.

Contest file me apni chhoti classes `Main` ke andar `static class Point { ... }` ki tarah rakho. `static` ke bina class `Main` ke 1 object ki ho jaati hai, aur `static main` ke andar `new Point(...)` compile nahi hota.
