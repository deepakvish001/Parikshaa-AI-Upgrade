Before a festival, a post office tray holds items in order. An item is either a letter, given by its code (a string), or a tied bundle (an array of codes). The clerk makes a new tray:

- A letter whose code starts with `X` is torn: it is left out.
- A letter whose code starts with `R` is registered: it goes in, and **right after it** a slip `ACK-` followed by the code.
- Any other letter goes in as it is.
- A bundle **stays tied**, as one item. Torn letters are taken out of it; `R` letters inside get no slip. A bundle with nothing left is left out.

**Write the function `sortTray(tray)`.** It returns the new tray as an array. Do not change the old bundles.

`tray` is **not an array**. It is a sealed object with a single method, `tray.flatMap(fn)`, which works like the array method.

The program around your function is written for you. It prints the new tray and then counts the codes still in the old bundles.
