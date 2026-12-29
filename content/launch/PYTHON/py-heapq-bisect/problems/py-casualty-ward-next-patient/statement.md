Write a waiting room where the doctor always takes the most serious patient next.

**Write the class `Ward`** with three methods.

- `add(name, severity)` puts a patient in the waiting room.
- `call()` removes the patient with the highest severity and returns the name; among equal severities, the one who was added to this ward first. If nobody waits, it returns `"-"`.
- `waiting()` returns how many patients wait.

The program around the class makes two separate wards, `A` and `B`, and for every `call` it prints the name and the number still waiting in that ward.
