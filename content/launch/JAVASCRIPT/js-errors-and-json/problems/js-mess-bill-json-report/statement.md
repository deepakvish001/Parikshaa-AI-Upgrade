The mess manager keeps one object with all the bills and wants to send it as JSON. Money is stored as a `Money` object that holds whole `paise`. The meals a student took are a `Set`.

**Write two things.**

1. The method `toJSON()` of the class `Money`. It returns the string `Rs R.PP`: rupees, a dot, and exactly two digits of paise. 405 paise is `Rs 4.05`.
2. `makeReport(data, hidden)`. It returns `JSON.stringify` of `data` with these rules, at every depth:
   - a property whose key is in the set `hidden` is left out;
   - a `Money` of 0 paise is left out (inside an array, JSON writes `null` in its place);
   - a `Set` is written as an array of its items, sorted with `sort()`.

Everything else is written as `JSON.stringify` writes it. The program builds `data` and prints your string.
