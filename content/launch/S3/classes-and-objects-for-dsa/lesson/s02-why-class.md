A **class** is a plan for a type. An **object** is 1 thing made from that plan. `Point` is the class; the point (3, 4) and the point (5, 5) are 2 objects of it.

A class puts 2 things together:

| Part | What it is | Point example |
|---|---|---|
| Data (fields, also called members) | The values every object carries | `x`, `y` |
| Work (methods, also called member functions) | Code that works on 1 object's data | `dist2()`, the squared distance from (0, 0) |

Without a class, you would write a free function `dist2(x, y)` and pass the 2 numbers each time. With a class, the work sits next to the data, and you write `p.dist2()`. Inside the method, `x` and `y` mean the `x` and `y` of `p`, the object you called it on.

Why does this help in DSA? 3 reasons:

- **1 name for a bundle.** A `vector<Point>` is one list of points, not 2 lists of numbers that must stay in step.
- **The rules live in 1 place.** How to measure a point, or which edge comes first, is written once inside the type. Every loop and every `sort` uses the same rule.
- **Containers understand your type.** Once a type knows how to compare itself, `sort`, `set`, `map`, `priority_queue` (C++) and `TreeSet`, `TreeMap`, `PriorityQueue` (Java) take it like a number.

An object of a small class costs little. In C++ a `Point` with 2 `int` fields is just 8 bytes, the same as 2 separate `int` values.
