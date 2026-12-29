**Find the mistakes** in a function that groups village names which are the same text stored as different **code points** (Unicode's numbers for characters).

Two names are the **same** when they are Unicode **compatibility equivalent**, for example when they differ only in:

- a letter stored as one code point or as a letter plus mark: `095C` or `0921 093C`;
- marks on one letter in another order: `093C 094D` or `094D 093C`;
- wide, small, raised or circled forms of a character: `FF12` (a wide 2) or `0032` (the plain 2).

All else is a real difference: a missing mark, another order of vowel signs, a capital letter, or a digit of another script (`0968` is not `0032`).

**`same_name_groups(names)`** gets a list of strings. It must return the number of different names, and a list giving for each name the number (from 1) of the **first** name in the list that is the same as it.

**The program in the editor is broken.** It runs, but a village is often counted again when it comes in the list once more, and houses with wide digits never meet their plain twins. Find the mistakes and repair the function.
