A **constructor** runs when an object is made. It has the class's name and no return type, and it fills every field, so no object is ever half ready.

- **C++** can use an **initializer list**: `Point(int x, int y) : x(x), y(y) {}`. In `x(x)` the outer `x` is the member, the inner one the parameter. `const` and reference members can only be set this way.
- **Java** sets fields in the body: `this.x = x;`.

**`this`** is the object the method was called on: a pointer in C++ (`this->x`), a reference in Java (`this.x`). You need it when a parameter has the same name as a field.

**Instance or static.** Every object has its own copy of an **instance** field. A **static** field has exactly 1 copy, shared by the whole class: `Point::created` in C++, `Point.created` in Java. A static method has no `this`, so it cannot use `x` without an object; that is why Java methods called from `static main` are `static` too.

**Worked example 1: a Point with a constructor, `this` and a static counter.** p = (3, 4); q = `p.moved(2, 1)`, a new point (5, 5) made through the constructor, while p stays the same; r = (−6, 8). The squared distances are 25, 50 and 100, and the counter says 3: the constructor ran 3 times, once inside `moved`.

> **Note:** In C++, `const` after `dist2()` promises not to change the object; only such methods can be called on a `const Point&`. `1LL *` keeps `x * x` from overflowing an `int`.
