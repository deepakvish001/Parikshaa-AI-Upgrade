**Write the class `Pen` and two inks, `BottleInk` and `GelInk`**, so that a pen can change its ink in the middle of a page.

The interface `Ink` is given:

- `flow(wanted)`: gives ink for up to `wanted` letters and returns for how many letters it gave.
- `colour()`: returns the colour as a word.

The two inks start with ink for `amount` letters, and use it up:

- `BottleInk(colour, amount)` gives as much as it still has, at most `wanted`.
- `GelInk(colour, amount)` gives all of `wanted`, or, when it has less than that, gives `0` and keeps what it has.

`Pen(ink)` starts with an empty page:

- `write(word)` calls `flow` **once**, with the length of `word`. It writes as many letters from the start of the word as the ink gave, and returns that number. If it is above `0`, the pen then asks for `colour()` and puts one piece `colour:letters` on its page. If it is `0`, nothing is put there.
- `change(ink)` puts another ink in and returns the ink that was in before, the same object. The page stays as it is.
- `page()` returns the list of pieces in the order of writing. The program may add to this list; the pen's page must not change by that.
- `used()` returns how many letters this pen has written with all its inks.

Two pens may hold the same ink object: both then use up the same ink. An ink that comes back later has what it had left.

The program has an ink of its own, `MagicInk`, whose colour changes each time it flows.
