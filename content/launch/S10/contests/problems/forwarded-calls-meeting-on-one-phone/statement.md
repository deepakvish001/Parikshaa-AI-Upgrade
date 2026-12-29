Count the calls that are on the same phone as a given call at a given second.

- There are `n` phones. Phone `i` forwards every call to phone `f_i`, which may be `i` itself.
- At second `0` one call starts on **every** phone. Every second, every call moves to the phone that its current phone forwards to.
- Calls never end and never disturb each other, so one phone can hold many calls.

You get `q` questions, each with a phone `u` and a time `t`. Take the call that **started on phone `u`**. **At second `t`, how many calls are on the same phone as it**, counting itself?

Write the function `sharedRings(forward, queries)` (in Python and C: `shared_rings`) that returns the answers in order.
