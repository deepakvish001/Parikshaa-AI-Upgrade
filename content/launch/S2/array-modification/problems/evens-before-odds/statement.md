Meera is playing **Lift Master**, a phone game set in a giant tower. The tower has floors from `-1000` (the deepest parking level) to `1000`, and floor `0` is the ground floor. Requests for the lift come in one by one, and each request is a floor number.

The tower has two lifts. Lift A stops only at **even** floors, and lift B stops only at **odd** floors. The game wants one list for the control room: **all requests for lift A first, then all requests for lift B**, and inside each part the requests must stay in the order they came.

**Print every even floor number in its order, then every odd floor number in its order.**

Write the function `evensFirst(a)`. It gets the array `a` of floor numbers and returns a **new array** of the same size with the answer; you do not have to change `a`. The program around it prints the array you return, on one line with single spaces.

Remember that negative floors can be odd too: `-5` is odd and `-4` is even. `0` is even. If there are no even floors, the odd ones are printed alone, and the other way round.
