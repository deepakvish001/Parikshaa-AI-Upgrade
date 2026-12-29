## Problem

**Lend a few cameras to many threads, with waiting, and get every one of them back.**

```text
Input              Output
7                  asha:cam1
cam1 cam2          ravi:cam2
lend asha          -
lend ravi          -
lend meena         yes meena:cam2
shoot kabir good   -
back ravi cam2     yes kabir:cam2:good
free
back meena cam2
```

Both cameras are out, so Meena and Kabir sleep. The returned `cam2` goes to Meena, and after her to Kabir, whose `with` block gives it back at once.

## Understand The Problem

- A free camera and a lent camera are in two different places of the pool, never in both.
- A return is only a claim. The pool compares it with what it knows.
- A photo can fail, a camera must not disappear with it.

> **Note:** The list from `free()` is a copy. What the program does with it is not the pool's business.

## Coming Up With The Solution

### Example 1: one camera and a blurred photo

There is one camera. Tara lends it and Ravi wants to shoot, so he sleeps. Tara returns it: the answer is `True` and Ravi wakes. His photo raises, `finally` gives the camera back, and the error reaches his caller. If Tara returns the camera again, she gets `False`.

**Why this example?** Return, waking, failure and a second return all meet at one camera.

### Brute force

Lend by hand and write a return after every use. Every caller has to remember it on every path, and the first exception takes a camera away for ever.

### Optimal

The pool keeps a line of free names and a map from camera to holder, both under one condition. `lend` sleeps in a `while`, `give_back` checks the holder and wakes one sleeper, because one camera helps one person. `lent` adds no new state: it is `lend`, `try`, `finally`, `give_back`.

```text
  person threads              CameraPool
  lend(person) ----------->  _free    c2, c3   (longest free first)
  give_back(person, c) --->  _holder  c1 -> asha
                                 ^
  with lent(person) as c:        | lend at the start,
      ...block...  --------------+ give_back at the end, always
                                 |
                               cond   (sleep while _free is empty)
```

## Writing The Solution

Make one `CameraPool`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a call, O(c) for the list of c free cameras and the extra space is O(c).

Common mistake: Taking back whatever is handed in. A second return puts the same name in the line twice, and two people walk away with one camera.

**Who lends must know who holds, and must take back on every path.**
