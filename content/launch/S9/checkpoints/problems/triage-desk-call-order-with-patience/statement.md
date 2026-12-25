`n` patients are waiting at the triage desk of a hospital. They arrived one after another and are numbered `1` to `n` in that order. Patient `i` has urgency `u[i]`; a larger number is more urgent. All of them are already waiting, and the desk calls them **one at a time**.

A patient is **overtaken** each time someone who arrived later is called before them. The hospital promises that **no patient is overtaken more than `k` times**.

The desk wants the best order that keeps the promise. To compare two orders, look at the first call where they differ: the better order calls a patient with higher urgency there. If both have the same urgency, the better one calls the patient who arrived earlier.

**Find the best order.**

Write the function `callOrder(k, u)` (in Python and C: `call_order`) that returns the patient numbers in the order they are called.
