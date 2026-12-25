Two actors, A and B, are on the set, and both use the same method `cue`. A cue is prepared now and spoken later, maybe by someone else's hand.

**Write the method `cue`.** `actor.cue(...first)` returns a new function. When that function is called with words `second`, it returns one string with these parts, joined by single spaces:

- the **current** `name` of the actor on whom `cue` was called, or `nobody` if `cue` was called without an actor;
- `x+y:`, where `x` is how many words `cue` got and `y` how many the new function got now;
- all the words of `first`, then all the words of `second`.

It does not matter on whom the new function is called. One run must not change what a later run prints. The program prints every result and can rename an actor in between.
