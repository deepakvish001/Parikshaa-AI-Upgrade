Every function call puts a **frame** on top of the stack: the call's own small box with its **parameters**, its **local variables** and the **return address** (where to continue in the caller). When the call returns, its frame is removed. The last frame pushed is the first one popped. If `main` calls `area(3, 4)` and `area` calls `square(4)`, then while `square` runs:

```
top ->  square(x = 4)
        area(w = 3, h = 4)
        main()
```

**Recursion is many frames of the same function.** Each call has its own frame and its own copy of `n`, which is why `sum(4)` and `sum(3)` do not mix up their values.

What matters for memory is the **depth**: how many frames are open at the same time. A recursion can make millions of calls and still be shallow, if each call returns before the next one opens. A chain where every call waits for the next is as deep as it is long.

So a recursion uses about **depth × frame size** of stack. A frame is small, often tens to a few hundred bytes, but it grows with every local variable, and a lot with a local array.
