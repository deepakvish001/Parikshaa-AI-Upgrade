Your company writes the software of a metro's ticket machines. Before every update Meenal from the metro office asks: "What will be different for us?" Last time she got the list of the newest version only, although her machines jumped over three versions. Nobody told her about the new paper size, and forty printers jammed.

**Write `letter(changes, runs, goes_to, parts)`.** Her machines run version `runs` and will get version `goes_to`. `parts` lists the parts of the software that this metro uses. Each change is a dict:

- `id`, a number; `in`, the version that brought it, like `"5.10.0"`;
- `part`, like `"coins"`, or `"all"` for something that touches everyone;
- `kind`: `"act"` (she must do something), `"new"` or `"fixed"`;
- `text`, the line for the letter;
- sometimes `"inside": true`: only our own team should hear of it;
- sometimes `undoes`: the `id` of an earlier change that this one takes back.

The letter holds the changes that came **after** `runs`, up to **and with** `goes_to`, whose part she uses (or `"all"`), and that are not `inside`. Versions are compared number by number: `5.10.0` is newer than `5.9.2`.

When a change and the one that undoes it are **both** in that range, leave out both, whatever their part: she never sees either. If the change that was taken back is outside the range, treat the other one like any change.

Return a dict with the three keys `act`, `new` and `fixed`, each a list of texts, oldest version first and then smaller `id` first.
