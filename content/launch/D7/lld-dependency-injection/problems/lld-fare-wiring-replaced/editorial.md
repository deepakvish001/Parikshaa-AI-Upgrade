## Problem

**Join fares from makers and wrappers, and give a test its own copy with one part replaced.**

```text
Input                       Output
7                           53 3
rate main meter 10          108 3
rate main toll 2
sum main all 2 meter toll
plus main meter 5
ask main all 4
fake main test meter 100
ask test all 4
```

The meter with its wrapper gives 45 and the toll 8. The copy has a bare meter of 100, so it gives 108, and all other parts are as before.

## Understand The Problem

- A wrapper is a `Fare` itself, so nobody who asks for the part notices it.
- The replaced part is bare: a test wants to see exactly the fare that it handed in.
- The number of makers shows that a shared part was made once and an unused one never.

> **Note:** Wrapping in the wiring is the decorator pattern. Neither the part nor its users change for it.

## Coming Up With The Solution

### Example 1: a meter with a cap

The meter takes 10 a kilometre, then plus 5, then a cap of 40. For 3 kilometres it is 35. For 4 it would be 45, and the cap makes it 40.

**Why this example?** With the cap inside and the plus outside, the second answer would be 45.

### Brute force

Join everything by hand, once for the program and again for each test. A change in the program is then forgotten in some test.

### Optimal

Keep a map of makers and a map of wrapper lists. `build` creates a small object with an empty memory, which is also the `Parts` for the makers. `replace` copies both maps and the lists, sets one maker and drops the wrappers of that part.

```text
   Wiring  ---- build(name) ---->  one set of Parts   get(name)
   provide, wrap                        |
   replace(name, maker)                 | runs the maker once,
      |                                 | then wraps
      v                                 v
   a new Wiring                 wrapper( wrapper( Fare ) )
   (own makers, own wrappers)            each is a Fare: of(km)
```

## Writing The Solution

Make one `Wiring`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(p + w) for a build or a replace, with p parts and w wrappers and the extra space is O(p + w).

Common mistake: Copying only the outer map. Both wirings then hold the same lists, and a wrapper added in a test changes the fares of the real program.

**Let a test change a copy of the wiring, never the wiring itself.**
