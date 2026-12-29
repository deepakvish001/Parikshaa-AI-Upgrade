Put emergency room patients, records `(name, severity, age, arrival)`, in the doctor's order:

1. higher `severity` first;
2. among equal severity, patients aged **60 or more** before the others (the exact age does not matter further);
3. then the smaller `arrival` minute;
4. then the name in alphabetical order.

**Write the function `triage(patients)`.** It gets a list of tuples and **returns a new list** of the same tuples in this order. The list you are given must stay as it was.
