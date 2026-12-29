## Problem

**Let listeners change the channel from inside a call without spoiling the round that is running.**

```text
Input                       Output
9                           yes
actor asha                  yes
actor ravi                  asha:hello ravi:hello asha:bye
join asha                   1
join ravi                   asha:again
act ravi hello leave ravi
act ravi hello say bye
say hello
size
say again
```

Ravi leaves and speaks while he hears hello. The word bye waits, and its round finds only asha.

## Understand The Problem

- `hear` is foreign code. It may call you back before it returns.
- There are two lists: who is in now, and who belongs to this round.
- With the queue, everybody hears the messages in the same order.

> **Note:** Code that is entered again before it has finished is called re-entrant. An observer list meets this sooner or later, because a listener often reacts by leaving.

## Coming Up With The Solution

### Example 1: a class group

Meena and Tara are in. Meena hears "test" and says "when"; Tara hears "test" and adds Omkar. The round of "test" was Meena and Tara. Now "when" starts, and it goes to Meena, Tara and Omkar.

**Why this example?** Somebody joins between the moment a message is said and the moment its round starts.

### Brute force

Loop over the list and call each one. In Python and JavaScript the loop jumps over somebody when one leaves, Java throws an exception, and in C++ the iterator breaks.

### Optimal

`join` and `leave` change the real list at once. `say` puts the message into the queue; if a round is running, it returns. Otherwise it takes messages one after another, copies the list for each and tells the copy. `OnceListener` needs nothing special: it leaves and passes the message on, since leaving is safe now.

```text
   Channel ------------------>   «interface»
   join, leave, size    0..*      Listener  <-----------+
   say                          hear(message)           |
    |     ^                      ^         ^            | inner
    |     |                      |         |            |
    |     +------- leave ---- OnceListener-|------------+
    v                                      |
  queue of waiting messages              Actor (the program's)
```

## Writing The Solution

Make one `Channel`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(l) for a round and the extra space is O(l + waiting messages).

Common mistake: Copying the list and then asking `still in?` before each call. The round is then not fixed: what a listener hears depends on who was told before it.

**Before you call foreign code in a loop, copy the list, and let new work wait its turn.**
