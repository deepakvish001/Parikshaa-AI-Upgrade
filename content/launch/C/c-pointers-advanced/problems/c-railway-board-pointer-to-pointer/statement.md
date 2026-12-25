A station has `n` platforms. A train name is written **once** in memory, on a name card. `char *platform[n]` says which card stands at each platform.

Two more tables look at the platforms, not at the cards: `char **screen[n]` and `char **index[n]`. Each entry holds **the address of one element of `platform`**. At the start, `screen[i]` and `index[i]` both hold `&platform[i]`.

**Write four functions. Do not change or copy any characters.**
- `void swap_trains(char **a, char **b)`: the two platforms `*a` and `*b` exchange their cards.
- `void watch(char ***screen, char **platform)`: the screen now shows the given platform.
- `void swap_screens(char ***a, char ***b)`: the two screens exchange the platforms they show.
- `void sort_index(char ***index, int n)`: reorder the **entries of `index`** so that the names they lead to are in `strcmp` order. For equal names the lower platform comes first. No platform changes.

The program around the functions is written for you. To show an entry, it prints the platform number, the name there now, and the number of the card.
