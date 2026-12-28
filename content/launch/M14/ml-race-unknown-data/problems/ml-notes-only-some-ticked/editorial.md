## Problem

**Find the notes about lost things in a pile without ticks, when only some right notes are ticked and no wrong one is marked.**

```text
Input                                                                                 Output
1                                                                                     1 0 0 1 0 0 0 1
8013 0 10 8 24
sidahe nepe nepe nepe neda nepe sidahe jogu neda nepe neda hisu nepe nepe
dode dode nepe nepe nepe tubo nepe nepe ruki dode beru
baku dode ruki tubo nepe nepe nepe beru nepe sige nepe sige
nepe baku sige baku sidahe beru nepe beru nepe
jogu nepe jogu tubo neda ruki
beru nepe nepe beru nepe beru megu beru
jogu nepe neda neda ruki nepe sidahe neda sige neda jogu
jogu neda neda nepe baku nepe jogu megu neda nepe jogu
neda jogu jogu nepe jogu nepe tubo tubo sidahe nepe neda jogu jogu baku
sige jogu nepe nepe nepe jogu nepe jogu nepe neda nepe
nepe ruki dode dode bimu hisu nepe sige nepe beru
sidahe hiberu ruki neda hiberu ruki neda biga neda hiberu hiberu
ketu sidahe sige hiberu hiberu ruki ketu hiberu hiberu hiberu ketu ketu ruki hiberu
tubo jogu jogu tubo neda jogu neda jogu sige sidahe baku ruki
hiberu biga neda ruki neda biga hiberu hiberu neda neda
kali hiberu kali kali ketu kali
sige biga sige neda hiberu tubo hiberu
beru dode nepe dode dode dode beru
```

Notes 1, 4 and 8 use the words of the ticked notes. The other five hold words that no ticked note has.

## Understand The Problem

- A tick is certain, but a missing tick says almost nothing.
- The share of wanted notes in the pile is unknown and must be estimated.
- Made-up words have no meaning, so only counts can help.

> **Note:** Say 60 notes are ticked and 200 wanted ones are not. Even a perfect model of "ticked or not" gives a wanted note a chance of 60 / 260, about 0.23. With a line at one half it finds nobody.

## Coming Up With The Solution

### Example 1: one telling word

In 10 ticked notes the word `bako` appears 8 times. In 40 others it appears 16 times. If wanted notes use it 0.8 times each and the others never, about 16 / 0.8 = 20 of the 40 are wanted, though none has a tick.

**Why this example?** It shows that the ticked notes tell how the wanted kind writes, and the pile then tells its own share.

### Brute force

Keep dictionaries of word counts and loop over every word in every round. The result is the same; it only runs slower.

### Optimal

Give each kind its own word shares. Begin with all notes of the pile as unwanted. Then repeat 40 times: count the words of each kind, each note split by its chance; take the log ratio of the two shares as a word's weight; add the weights of a note and the log odds of the present share. The wanted notes leave the wrong count little by little, so the picture of the unwanted kind becomes clean.

## Writing The Solution

Read the input, call `find_wanted`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(rounds * (m + n) * words) and the extra space is O((m + n) * words).

Common mistake: Training on ticked against not ticked and keeping the line at one half. Balancing the two piles helps, but hidden wanted notes still spoil the counts.

**No label is not a negative label.**
