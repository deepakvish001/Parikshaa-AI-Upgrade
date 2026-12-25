A post office has three kinds of letters, each built on the one before: `Letter`, then `Registered`, then `Express`. Each takes the weight `w` in its constructor.

`fee()` is virtual: a `Letter` costs `w`, a `Registered` costs the `Letter` fee plus `20`, an `Express` costs three times the `Registered` fee.

**Write the three classes.** Each constructor prints `<Class> in <fee>` and each destructor prints `<Class> out <fee>`, where `<Class>` is its own class and `<fee>` is what `fee()` returns when called right there, inside that constructor or destructor.

The program makes one object at a time, prints `pay <fee>`, and destroys it.
