A block office joins village lists typed on many phones. Two names can look the same on the screen and still be stored as different **code points**, the numbers that Unicode gives to characters. Two names are the **same name** when they differ only in these ways:

- a letter is stored as one code point or as a letter and its mark: `095C` or `0921 093C`;
- marks that sit in different places on one letter come in another order: `093C 094D` or `094D 093C`;
- a character is a wide, small, raised or circled form of a plain one: `FF12` (a wide 2) or `0032` (the plain 2).

Unicode calls such texts **compatibility equivalent**, and that is the exact rule here. All else is a real difference: a missing mark, another order of vowel signs, a capital letter, or a digit of another script (`0968` is not `0032`).

**`same_name_groups(names)`** gets a list of strings. It must return the number of different names, and a list that gives for each name the number (from 1) of the **first** name in the list that is the same as it.

**The program in the editor is broken.** It runs, but the office sees two troubles: a village is often counted again when it comes in the list once more, and houses with wide digits never meet their plain twins. Find the mistakes and repair the function.
