In an office, every person has at most two juniors: a left one and a right one. An important file is read in a fixed way. A person reads it first. Then it goes to the whole team under the left junior. Only after that whole team has finished does it go to the whole team under the right junior. Every team follows the same rule inside itself.

**Print the employee numbers in the order in which they read the file.** A missing junior is simply skipped.

Write the function `readOrder(root)` (in Python and C: `read_order`) that returns the employee numbers as a list. `root` is the top node; the tree is already built for you from the input.
