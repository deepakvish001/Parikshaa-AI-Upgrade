At the Pushkar fair, a game stall gives every visitor a **ticket with a long number** printed on it. Some numbers are short, and some have thousands of digits.

The prize depends on the **lucky digit** of the ticket. To find it, add all the digits of the number. If the sum has more than one digit, add the digits of the sum. Keep going until **one digit** is left. That digit is the lucky digit.

For example, `48795` gives `4 + 8 + 7 + 9 + 5 = 33`, then `3 + 3 = 6`, so its lucky digit is `6`. The ticket `0` has the lucky digit `0`.

**For each ticket, print its lucky digit.**

A ticket number has no leading zeros, except the ticket `0` itself. A ticket can have up to 100000 digits, so it does not fit in any integer type.

The starter code gives only the skeleton. You write the reading, the solving and the printing.
