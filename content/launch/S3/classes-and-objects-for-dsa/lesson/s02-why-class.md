A **class** is a plan for a type. An **object** is 1 thing made from it: `Point` is the class, and (3, 4) and (5, 5) are 2 objects.

| Part | What it is | Point example |
|---|---|---|
| Fields (data members) | Values every object carries | `x`, `y` |
| Methods (member functions) | Code that works on 1 object's data | `dist2()`, the squared distance from (0, 0) |

Without a class you write `dist2(x, y)` and pass 2 numbers each time. With a class the work sits next to the data: `p.dist2()`, where `x` and `y` mean the fields of `p`.

Why this helps in DSA:

- **1 name for a bundle.** A `vector<Point>` is 1 list, not 2 lists that must stay in step.
- **The rule lives in 1 place.** Which edge comes first is written once, inside the type.
- **Containers understand your type.** Once it can compare itself, `sort`, `set`, `map` and `priority_queue` (C++) or `TreeSet`, `TreeMap` and `PriorityQueue` (Java) take it like a number.
