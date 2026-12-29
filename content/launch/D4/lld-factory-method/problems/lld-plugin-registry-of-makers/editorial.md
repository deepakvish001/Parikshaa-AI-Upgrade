## Problem

**Make plug-ins by name without writing any plug-in's name into the class that makes them.**

```text
Input             Output
9                 yes
install total     yes
install limit     yes
own double        double limit total
names             made
make a total 10   15
send a 5          20
send a 5          made
make b double 2   14
send b 7
```

`a` is a running total from 10, so two times 5 gives 15 and 20. `b` is the program's plug-in with setting 2, and 7 becomes 14.

## Understand The Problem

- A maker is a promise to build, so storing it costs nothing and builds nothing.
- Every `create` calls the maker again, so every item has its own state.
- The class that knows how it is built is the class itself: that is what `install` is for.

> **Note:** Such a table of makers is called a registry, and it is a factory that can grow while the program runs.

## Coming Up With The Solution

### Example 1: a phone that gets a new app

`own zoom` stores a maker, and `calls` is 0. `make p zoom 3` calls it, `calls` is 1 and `send p 5` gives 15. After `remove zoom` nothing new can be made, but `send p 5` still gives 15.

**Why this example?** It keeps the three moments apart: to register, to make and to use.

### Brute force

Write `create` with an `if` for `total` and one for `limit`. It is short and right for both. The program registers a name that comes from the input, and no `if` can know it.

### Optimal

The registry holds one map from name to maker. `register` stores if the name is free, `create` looks up and calls, `names` builds a sorted list from the keys. Each plug-in registers its own constructor. The registry now depends on `Plugin` alone, and a new class needs no change in it.

```text
  PluginRegistry  --- 0..* (by name) --->  Maker
  register, unregister                     setting -> Plugin
  create, names                                 | makes
      ^        ^                                v
      | install(registry)                   «interface»
      |        |                              Plugin
      |        |                           handle(number)
  RunningTotal UpperLimit                       ^
      |        |            and Times           |
      +--------+-------- (the program's) -------+
```

## Writing The Solution

Make one `PluginRegistry`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a create, O(n log n) for names and the extra space is O(n).

Common mistake: Storing a finished object under each name. The first `make` looks right, and the second gets the old sum and the old setting.

**Store how to make it, not the thing that was made.**
