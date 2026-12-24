An underground network has `n` joints and `n - 1` cables. Every joint can be reached from every other one. The transformer is at joint `s`, and each cable has a length in metres.

Voltage is weakest at the joint whose cable route from the transformer is the longest **in metres**. An electrician must check it.

**Find that joint and the length of its route.** If several joints are equally far, take the one with the smallest number.

Write the function `farthestJoint(n, s, u, v, w)` (in Python and C: `farthest_joint`) that returns the joint and the metres.
