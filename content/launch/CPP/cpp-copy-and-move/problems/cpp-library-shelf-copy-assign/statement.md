A library has `m` shelves. A `Shelf` holds some book numbers in an array made with `new[]`; different shelves can hold different counts.

`a = b` must make shelf `a` hold the same books as `b`, in an array of its own, and must give back shelf `a` itself. It must also work when `a` and `b` are **the same shelf**.

**Write `Shelf& operator=(const Shelf& other)`.** The constructors, the destructor and the other methods are written for you.
