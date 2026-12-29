**Find the best order to call `n` patients such that no patient is overtaken more than `k` times.**

- Patients are numbered `1` to `n` in the order they arrived. Patient `i` has urgency `u[i]`; larger is more urgent.
- All are already waiting and are called **one at a time**.
- A patient is **overtaken** each time someone who arrived later is called before them.
- To compare two orders, look at the first call where they differ: the better one calls higher urgency there. If both have the same urgency, the better one calls the patient who arrived earlier.

Write the function `callOrder(k, u)` (in Python and C: `call_order`) that returns the patient numbers in the order they are called.
