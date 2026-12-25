A school has `n` sections. Each section has a star register. Some students try to change the number by writing on the register object from outside.

**Write the function `makeRegister()`.** It returns a new register: an object with three methods.

- `add()` gives one star and returns the new number of stars.
- `remove()` takes one star away and returns the new number. At `0` stars it stays `0`.
- `count()` returns the number of stars.

A new register has `0` stars. Every register counts on its own, and **the number must not be changeable from outside**.

The program around your function is written for you. It makes one register per section. A prank writes a value `v` over every property of a register that is not a function, and also sets `stars`, `total` and `value` to `v`.
