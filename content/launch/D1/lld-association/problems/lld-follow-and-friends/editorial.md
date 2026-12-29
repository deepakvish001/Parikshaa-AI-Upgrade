## Problem

**Link objects of one class in one direction, and read friendship off these links.**

```text
Input                Output
7                    yes
follow anu bala      -
friends anu          yes
follow bala anu      bala
friends anu          anu
friends bala         yes
follow bala chitra   chitra
suggestions anu
```

After the first follow `anu` has nobody who follows back. The second follow turns two one way links into a friendship. `chitra` is followed by the friend `bala`, so she is suggested to `anu`.

## Understand The Problem

- A follow has a direction, so each person needs two lists: whom I follow, and who follows me.
- A block belongs to the one who made it, but it stops both.
- Friends and suggestions are answers, not facts to be stored.

> **Note:** A class linked with itself is a self-association. Objects of one class may touch each other's private fields.

## Coming Up With The Solution

### Example 1: three neighbours and their spare keys

Ira gives a key to Jai, and Jai gives one to Ira: they trust each other. Jai also gives a key to Kim. When Ira takes her key back, nobody has to cross out a "trust" list. Ask again, and only one key is left between them, so the trust is gone.

**Why this example?** One change was enough, because the second fact was never written down.

### Brute force

Keep a list of friends too. Then `follow`, `unfollow` and `block` have to mend it, in two objects each time. That is six places for one mistake.

### Optimal

`follow` and `unfollow` change both ends of one link. `block` notes the block and calls `unfollow` in both directions, so no other method handles links. `friends` filters the following list. `suggestions` walks from friends to the people they follow, counts and sorts.

```text
              follows
          +------------+
          | 0..*       |        stored:  following, followers, blocked
          v            |        derived: friends, suggestions
        Person --------+
          |   0..*
          +---- blocks ----> Person
```

## Writing The Solution

Make one `Person`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k) for a change, O(f·k) for suggestions, f friends and lists of k and the extra space is O(k).

Common mistake: Asking only "do I block him?" in `follow`. The blocked person asks the same about himself, finds nothing, and follows again.

**Store the links, and work out what follows from them.**
