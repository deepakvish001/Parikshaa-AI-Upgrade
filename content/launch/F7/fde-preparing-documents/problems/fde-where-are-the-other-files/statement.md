Decide for every file of a folder whether the search takes it, and if not, give **one** reason.

A pump maker sent 400 files for the new search. Only 310 are in it, and nobody could say where the others went.

**Write `take_in(files, languages)`.** `languages` are those that the search speaks. `files` is the folder in its order, each file a dict:

- `name` (all different), `model`, `lang`, `status`, `pages`;
- `rev`: a whole number, bigger is newer;
- `letters`: how many letters of text were found in it;
- `sum`: equal for files with equal text.

The **first** rule that fits gives the reason:

1. `draft`: its `status` is not `"final"`.
2. `language`: its `lang` is not in `languages`.
3. `scan`: it has fewer than 50 letters for each page, so it is only a picture of paper.
4. `old`: among the files that rules 1 to 3 leave in, one has the same `model` and `lang` and a bigger `rev`.
5. `copy`: a taken file before it in the folder has the same `model`, `lang` and `sum`.

Every other file is taken. **Return a dict**, both lists in the order of the folder:

- `take`: the names of the files that are taken;
- `left`: for every other file `[name, reason, instead]`. `instead` is the file to read in its place: for `old` the one with the biggest `rev` (of several, the first in the folder), for `copy` the taken file with the same text, otherwise `null`.
