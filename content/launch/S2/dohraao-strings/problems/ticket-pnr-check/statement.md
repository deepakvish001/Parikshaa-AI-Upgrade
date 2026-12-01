At the Nagpur railway station, Imran writes a small checker for the ticket counter. A passenger reads out a **PNR**, and the checker says whether it can be a real one.

A PNR is valid when it follows **three rules**, checked **in this order**:

1. It has **exactly 10 characters**. If not, the answer is `LENGTH`.
2. Every character is a **digit** `0` to `9`. If not, the answer is `NOT_DIGITS`.
3. The **last digit** equals the **sum of the first 9 digits, modulo 10**. If not, the answer is `CHECKSUM`.

If all three rules hold, the answer is `VALID`. When a string breaks more than one rule, print only the **first** rule it breaks. For example, `PNR-12345678` has 12 characters and also letters, and the answer is `LENGTH`.

For `1234567895`: the first 9 digits add up to `45`, and `45 % 10 = 5`, which is the last digit, so it is `VALID`.

**For every string, print `VALID` or the name of the first rule it breaks.**

The starter code gives only the skeleton. You write the reading, the solving and the printing.
