A container is an object that holds other values and gives you a small set of operations on them: add, remove, look up, walk through. You use the operations; the container handles the memory.

Why not always use a plain array?

- **The size may not be known.** You read values until the input ends, or a list grows as a search runs. A plain array is fixed when it is made.
- **Shifting is easy to get wrong.** Inserting into the middle of an array by hand needs a loop that moves items in the right direction. Containers have done this correctly for years.
- **The cost is written down.** Each container promises a complexity for each operation. You can plan your algorithm with those promises before you write a line.

Containers come in families. This chapter covers **sequence containers**, which keep items in the order you put them in: `vector`, `deque` and `array` in C++, `ArrayList`, `ArrayDeque` and plain arrays in Java. Later chapters cover the other families: hash sets and maps (find by key, on average O(1)), ordered sets and maps (sorted, O(log n)), and stacks, queues and priority queues.

> **Note:** A container is not free. Every element of a Java `ArrayList<Integer>` is a boxed object, as the previous chapter showed. In C++ the cost is smaller, but a `vector` still copies all its items when it grows. Knowing these hidden costs is part of choosing well.
