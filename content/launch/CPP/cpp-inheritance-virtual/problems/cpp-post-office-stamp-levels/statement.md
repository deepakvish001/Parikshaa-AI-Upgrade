Write three letter classes, each built on the one before (`Letter`, then `Registered`, then `Express`), whose constructors and destructors print the fee they see.

Each takes the weight `w` in its constructor. `fee()` is virtual: a `Letter` costs `w`, a `Registered` costs the `Letter` fee plus `20`, an `Express` costs three times the `Registered` fee.

Each constructor prints `<Class> in <fee>` and each destructor prints `<Class> out <fee>`, where `<Class>` is its own class and `<fee>` is what `fee()` returns when called right there, inside that constructor or destructor.

The program makes one object at a time, prints `pay <fee>`, and destroys it.
