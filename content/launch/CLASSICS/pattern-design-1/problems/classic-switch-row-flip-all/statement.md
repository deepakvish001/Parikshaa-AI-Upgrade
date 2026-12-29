Keep track of a long row of lights as commands change them, and answer questions about it. There are `n` lights, numbered `1` to `n`. All are off at the start.

A command can switch one light on, switch one light off, or **flip all** of them: every light that is on goes off, and every light that is off goes on. It can also ask whether all lights are on, whether any light is on, and how many are on.

**Carry out the commands in order and answer every question.** Switching on a light that is already on changes nothing, and the same holds for switching off. Each command should take the same short time, however long the row is.

Write `on(i)`, `off(i)`, `flip()`, `all()`, `any()` and `count()` (in C++, C and Java: `turnOn`, `turnOff`, `flip`, `allOn`, `anyOn`, `howMany`; in C with `_`).
