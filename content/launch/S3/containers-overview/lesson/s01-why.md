Almost every DSA solution keeps a group of values somewhere: the marks of a class, the edges of a graph, the people in a queue. You could manage raw arrays by hand, but you would write the same grow, shift and search code again and again, with new bugs each time.

**Containers** are ready-made, tested tools for this. C++ calls its set the **STL** (`vector`, `deque`, `array`, `pair`, `map` and more). Java calls its set the **Collections** (`ArrayList`, `ArrayDeque`, `HashMap` and more).

Using them well is not about remembering names. It is about knowing what each one costs. A `vector` adds at the back in amortised O(1), but adds at the front in O(n). Pick the wrong tool and a correct program gets Time Limit Exceeded at n = 10^5. This chapter opens the box: how a `vector` grows inside, when a `deque` is the better choice, how to keep 2 values together, how to walk through a container safely, and a table to choose with.
