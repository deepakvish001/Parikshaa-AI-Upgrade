**Write the class `Container`**, which finds every mistake in its wiring before it makes a single part, and only then starts.

A **maker** is given a list of finished parts, in the order of the needs, and returns a new part.

- `put(name, lifetime, needs, maker)` adds a part. It returns false and changes nothing when the name is taken or the container has started, otherwise true. The program uses the list `needs` again for other things after the call.
- `check()` makes nothing and returns a list of words:
  1. `missing:<part>:<need>` for each need that was never put. By part in alphabetical order, then in the order of its needs.
  2. `circle:<a>+<b>+…` for each circle. Two parts are in the same circle when each needs the other, directly or through further parts. A part that needs itself is a circle too. The names in a circle are in alphabetical order, and the circles go by their first name.
  3. `captive:<holder>:<held>` for each `single` part that holds a `request` part: it needs it directly, **or through `fresh` parts only**. In alphabetical order by holder, then by held.
- `start()` returns false and makes nothing when `check()` has something to report. Otherwise it makes every `single` part once, in alphabetical order, and returns true. A second `start()` returns true and makes nothing.
- `serve(name)` handles one new request and returns the part. It returns null (`None`, `nullptr`) when the container has not started or the name is unknown.

When a part is made, its needs are got first, in their order. A `single` part exists once. A `request` part exists once in each `serve`. A `fresh` part is made anew for each one that needs it.
