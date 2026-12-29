Update the chance of a worn lift cable after each alarm reading, ring or silence.

**Write `fault_chances(start, hit, false, which, rang)`.** All but `start` are 1-D arrays. Before any reading the chance of a worn cable is `start`. For alarm `j` (from 0):

- `hit[j]`: chance it rings in one reading **if worn**;
- `false[j]`: chance it rings in one reading **if fine**.

Reading `i` is from alarm `which[i]`, and `rang[i]` is 1 for a ring, 0 for silence. An alarm may be read many times. The cable does not change, and given its state readings are independent.

**Return a 1-D array, one per reading:** the chance the cable is worn given **all readings up to and including this one**.

There can be thousands of readings, and a long run of rings may be followed by a long run of silences. Do not change the inputs.
