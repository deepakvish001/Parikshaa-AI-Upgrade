Every time a function is called, the program puts a **frame** on top of the stack. A frame is the function's own small box. It holds:

- the **parameters**, as copies (or as references, if you passed by reference);
- the **local variables**;
- the **return address**: where to continue in the caller when this call ends.

When the call returns, its frame is removed, and the caller's frame is on top again. The last frame pushed is the first one popped. Say `main` calls `area(3, 4)`, and `area` calls `square(4)`. While `square` runs, the stack looks like this:

```
top ->  square(x = 4)
        area(w = 3, h = 4)
        main()
```

When `square` returns, its box goes away. When `area` returns, only `main` is left.

**Recursion is just many frames of the same function.** Each call gets its own frame with its own copy of `n`. That is why `sum(4)` and `sum(3)` do not mix up their values. The number that matters for memory is the **depth**: how many frames are open at the same time. A recursion can make millions of calls in total and still be shallow, if each call returns before the next one opens. A chain where each call waits for the next is as deep as it is long.

So the stack space of a recursion is about **depth × frame size**. The frame size is small, often tens to a few hundred bytes, but it grows with every local variable, and a lot with a local array.
