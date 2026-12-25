A hospital has two casualty wards, `A` and `B`. Each patient who arrives gets a severity number, and the doctor of a ward always takes the most serious one.

**Write the class `Ward`** with three methods. `add(name, severity)` puts a patient in the waiting room. `call()` removes the patient with the highest severity and returns the name; among equal severities, the one who was added to this ward first. If nobody waits, `call()` returns `"-"`. `waiting()` returns how many patients wait.

The program around the class is written for you. It makes two separate wards, and for every `call` it prints the name and the number still waiting in that ward.
