A film crew must shoot `n` short scenes on one long street today. Scene `i` runs from minute `s` to minute `e`, at metre `x` of the street.

A camera unit films one scene at a time. After a scene it can also film a later scene, if it can get there in time: walking takes 1 minute per metre, so scene `j` can follow scene `i` only if `e[i] + |x[i] - x[j]| <= s[j]`.

Hiring one camera unit costs `h` rupees. A unit may start at any place for free. Each metre it walks between two of its scenes costs 1 rupee.

**Find the smallest total cost to shoot every scene.** You choose how many units to hire.

Write the function `cheapestShoot(n, h, s, e, x)` (in Python and C: `cheapest_shoot`) that returns this cost.
