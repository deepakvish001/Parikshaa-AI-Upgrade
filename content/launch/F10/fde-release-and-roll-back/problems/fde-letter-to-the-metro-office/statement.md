Write the list of changes a customer gets when it jumps from one version to a newer one.

A metro's ticket machines once jumped over three versions, but its office got only the newest version's list. Nobody told them about the new paper size, and forty printers jammed.

**Write `letter(changes, runs, goes_to, parts)`.** The machines run version `runs` and will get `goes_to`. `parts` lists the parts of the software this metro uses. Each change is a dict:

- `id`, a number; `in`, the version that brought it, like `"5.10.0"`;
- `part`, like `"coins"`, or `"all"` for everyone;
- `kind`: `"act"` (the office must do something), `"new"` or `"fixed"`;
- `text`, the line for the letter;
- sometimes `"inside": true`: only for our own team;
- sometimes `undoes`: the `id` of an earlier change that this one takes back.

Rules:

1. Take the changes **after** `runs`, up to **and with** `goes_to`, whose part the metro uses (or `"all"`), and that are not `inside`.
2. Compare versions number by number: `5.10.0` is newer than `5.9.2`.
3. If a change and the one that undoes it are **both** in that range, leave out both, whatever their part, and even if one of them is `inside`. If the change taken back is outside the range, treat the other like any change.

**Return a dict with the keys `act`, `new` and `fixed`**, each a list of texts, oldest version first, then smaller `id` first.
