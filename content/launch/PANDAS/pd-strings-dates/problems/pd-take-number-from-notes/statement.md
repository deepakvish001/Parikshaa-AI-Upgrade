On a film set every video clip gets a name typed by hand, such as `cam2_TK14_good`. The **take number** is the run of digits written right after the capital letters `TK`. It can have leading zeros: `TK007` is take 7. Other numbers in the name are not the take number, and a name may have no take number at all. A name has at most one `TK` that is followed by a digit.

**Write the function `take_report(names)`.** It gets a list of names (text) and returns two values: the **largest take number** (an integer, or `None` when no name has one) and the **count of names without** a take number.

The program around the function reads the cases and prints the answers.
