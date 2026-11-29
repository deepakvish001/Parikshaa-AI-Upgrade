A **constructor** is a special method that runs when an object is made. It has the name of the class and no return type. Its job is to fill every field, so that no object ever exists half ready.

- **C++** can fill the fields with an **initializer list**: `Point(int x, int y) : x(x), y(y) {}`. The part after the colon sets each member before the body runs. In `x(x)` the outer `x` is the member and the inner `x` is the parameter. A `const` member or a reference member can only be set this way.
- **Java** sets the fields in the body: `this.x = x;`.

**`this`** means "the object this method was called on". In C++ it is a pointer, so you write `this->x`. In Java it is a reference, so you write `this.x`. You need it when a parameter has the same name as a field; otherwise plain `x` already means the field.

**Instance or static.** Every object gets its own copy of an **instance** field: p and q each have their own `x`. A **static** field belongs to the class itself. There is exactly 1 copy, shared by all objects, and you reach it through the class name: `Point::created` in C++, `Point.created` in Java. A static method has no `this`, so it cannot touch `x` without being given an object. That is also why the methods you call from `static main` in Java must be `static` too.

**Worked example 1: a Point with a constructor, `this` and a static counter.** The program makes p = (3, 4), then q = `p.moved(2, 1)` and r = (−6, 8). `moved` does not change p: it builds a new point (5, 5) through the constructor. The squared distances are 9 + 16 = 25, 25 + 25 = 50 and 36 + 64 = 100. The counter says 3, because the constructor ran 3 times, once inside `moved`.

> **Note:** In C++, `dist2()` and `moved()` end with `const`. That word promises the method does not change the object, and only such methods can be called on a `const Point&`. The `1LL *` makes the products 64-bit: with x near 10^5, `x * x` would overflow an `int`.
