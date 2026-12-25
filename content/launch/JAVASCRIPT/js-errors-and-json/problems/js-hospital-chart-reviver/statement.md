A hospital ward sends each patient chart as one line of JSON. Before the program uses it, some values must be changed while reading.

**Write the function `readChart(text)`** that parses `text` and applies these rules at every depth:

- the string `"NA"` means missing: the property is removed from its object, and an array item is removed so that the array gets **shorter**;
- if a key **ends with `At`** and its value is a string of the form `HH:MM`, the value becomes the number of minutes after midnight;
- an object that has both keys `ward` and `bed` becomes `new Bed(ward, bed)`.

All other values stay as they are, also `0`, `false`, `""` and `null`. If the whole text is `"NA"`, return `undefined`. The class `Bed` is given. The program prints what you return.
