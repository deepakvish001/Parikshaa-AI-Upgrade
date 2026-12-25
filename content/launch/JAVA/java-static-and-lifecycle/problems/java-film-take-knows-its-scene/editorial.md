## Problem

**Which class lets a take always show the latest title and take count of its own scene?**

```text
Input       Output
2 6         mela-1/2
mela mela   no
S 1         yes
S 2
S 1
P 1
C 1 2
C 1 3
```

Scene 1 has two takes, so the first one reads `mela-1/2`. The second take belongs to scene 2, the third to scene 1.

## Understand The Problem

- The number of a take never changes, but the title and the total do.
- Equal titles do not make two scenes one.

> **Note:** `scene.new Take()` ties the new take to that one scene.

## Coming Up With The Solution

### Example 1: one rename after two takes

Make a scene `dhol` and shoot two takes. The slate of the first is `dhol-1/2`. Rename the scene to `tasha`. Nothing inside the takes is touched, yet the first slate now reads `tasha-1/2`, because the title is read from the scene at the moment of asking.

**Why this example?** only the number is stored in the take, so there is nothing old to update.

### Brute force

Give every take its own copy of title and total, and walk over all takes after each change. With thousands of takes this is slow and easy to forget.

### Optimal

Declare `Take` inside `Scene` without `static`. Java then keeps a hidden reference from each take to its scene. `Scene` holds `title` and `total`; the constructor of `Take` raises `total` and stores it as its number. `Scene.this` names the outer object, so two takes are of the same scene exactly when these references are equal.

## Writing The Solution

Make one `Scene`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(takes).

Common mistake: making the counter `static`, which gives one numbering for the whole set instead of one for each scene.

**Store in the inner object only what is its own.**
