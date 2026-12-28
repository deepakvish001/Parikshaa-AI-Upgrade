An old lift in a housing society may have a worn cable. This is rare. Several small alarms watch the lift, and none of them is perfect: an alarm may stay silent though the cable is worn, and it may ring though the cable is fine.

Before any reading the chance of a worn cable is `start`. For alarm number `j`, counted from 0:

- `hit[j]` is the chance that it rings in one reading **if the cable is worn**;
- `false[j]` is the chance that it rings in one reading **if the cable is fine**.

The readings come one after another. Reading `i` is from alarm `which[i]`, and `rang[i]` is 1 for a ring and 0 for silence. The same alarm may be read many times. The cable does not change in this time, and once we know its state, no reading depends on the others.

**Write `fault_chances(start, hit, false, which, rang)`.** All but `start` are 1-D arrays. Return a 1-D array with one number a reading: the chance that the cable is worn, given **all readings up to and including this one**.

There can be thousands of readings, and a long run of rings may be followed by a long run of silences. Do not change the inputs. The program around your function reads the cases and prints the results.
