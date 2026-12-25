Patients waiting in an emergency room are records `(name, severity, age, arrival)`. The doctor sees them in this order:

1. higher `severity` first;
2. among equal severity, patients aged **60 or more** before the others (the exact age does not matter further);
3. then the smaller `arrival` minute;
4. then the name in alphabetical order.

**Write the function `triage(patients)`.** It gets a list of tuples and returns a **new list** of the same tuples in the doctor's order. The list you are given must stay as it was, because the reception desk still needs the order of the registration.
