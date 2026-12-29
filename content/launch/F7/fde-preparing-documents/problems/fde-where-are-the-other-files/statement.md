Mr. Raghavan, head of service at a pump maker, sent a folder with 400 files for the new search. The search shows 310. "Where are the other 90?" Nobody could say, and he stopped trusting the whole thing.

From now on every file of the folder is either taken or on a list with **one** reason.

**Write `take_in(files, languages)`.** `files` is the folder in its order. Each file is a dict: `name` (all different), `model`, `lang`, `rev` (a whole number, bigger is newer), `status`, `pages`, `letters` (how many letters of text were found in it) and `sum` (equal for files with equal text). `languages` are the languages that the search speaks.

For each file the **first** rule that fits gives the reason:

1. `draft`: its `status` is not `"final"`.
2. `language`: its `lang` is not in `languages`.
3. `scan`: it has fewer than 50 letters for each page. It is a picture of paper, and there is nothing to search.
4. `old`: among the files that rules 1 to 3 leave in, one has the same `model` and `lang` and a bigger `rev`.
5. `copy`: a file before it in the folder has the same `model`, `lang` and `sum` and is taken.

Every other file is taken. Return a dict with

- `take`: the names of the files that are taken, in the order of the folder;
- `left`: for every other file `[name, reason, instead]`, in the order of the folder. `instead` is the file to read in its place: for `old` the one with the biggest `rev` (of several, the first in the folder), for `copy` the taken file with the same text, otherwise `null`.
