A **variable** is a box in memory with a **name**, a **type** and a **value**.

```cpp
int chapatis = 6;
```

This line does three things: it makes a box that holds a whole number (`int`), names it `chapatis`, and puts `6` in it. That is called **declaring** the variable and **giving it a value**.

Later you can put a new value in the box:

```cpp
chapatis = 9;
```

**The old value is gone.** A box holds one value at a time. Notice there is no `int` this time: you write the type only once, when you make the box. Writing `int chapatis = 9;` again in the same block is an error, because the box already exists.

Read `=` as **"becomes"**, not "equals". `chapatis = chapatis + 1;` means "chapatis becomes its old value plus 1". It is not a maths equation.
