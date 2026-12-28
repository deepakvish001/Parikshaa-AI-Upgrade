## Problem

**Learn from last year's notes which desk each fresh note belongs to, so well that the mean F1 over the desks is at least 0.7.**

```text
Input                                                                          Output
1                                                                              1 0 0 1 0 1
4 1 12 2 6
0 jomuko buka mepa nomebe geki gete kakuti riso tudo mepa pikedi poba nomebe
0 gulu gulu sago nomebe gulu mepa jomuko sago
1 gibi gete sago gete mepa meso gada noda noda jejoka gete
0 gulu poba mepa tudo geki poba sago gulu biladu riso biladu buka
1 kugala ripo noda biladu tode ripo ripo
0 dani tere kakuti suji poba mepa sago nomebe
1 ripo pikedi komape pibe meko biladu sakujo kugala meko kisi
0 nomebe jomuko gulu poba buka mepa kisi leso buka tere gulu gulu
1 kugala noda biladu meko kato sakujo kugala
0 geki sebore nomebe buka beku pibe poba
0 tudo beku pibe tibi bike sebore
0 sojo poba sojo buka sago mepa gulu nomebe mepa biladu tudo buka buka
kato gada kato gada kugala tode jaleko pesi
buka sebore meso kato gimu biladu tibi tudo
poba lubi kato buka gulu buka potige sago gada buka sago gulu riso mepa
komape tode meko komape tode kugala kisi jejoka noda sebore noda kato
mepa gulu gulu gulu lubi ripo
kato noda biladu noda kato jomuko tode kato bita mepa gete
```

The words of each desk separate the six fresh notes completely, so every F1 is 1.

## Understand The Problem

- Every desk has the same weight in the score, busy or quiet.
- Code words carry no meaning; only their counts at each desk do.
- Words never seen before can be skipped: they say nothing about any desk.

> **Note:** Sending all notes to the busiest desk is often right for more than half of them, yet with 5 desks it scores only about 0.15.

## Coming Up With The Solution

### Example 1: one word, two desks

The mess has 100 words with "nani" 4 times, the lights desk has 10 words with "nani" 2 times. By raw count the mess wins, 4 against 2. By share the lights win, 0.2 against 0.04.

**Why this example?** It shows why a quiet desk needs shares: its counts are small only because it has little text.

### Brute force

Weigh each word by its rarity, average the notes of a desk and compare directions. This is a good method too and clears the bar.

### Optimal

Count each word at each desk and add 0.2 to every count, so an unseen word lowers a desk's chance without killing it. Divide by the desk's total and take logs. A note's mark at a desk is the sum over its words plus the log of the desk's share of notes. Everyday words add nearly the same to each desk, so they cancel out by themselves.

## Writing The Solution

Read the input, call `route_notes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(words · k) and the extra space is O(vocabulary · k).

Common mistake: Adding a full 1 to every count. For a desk with 60 words and a vocabulary of 200, the added counts outweigh the real ones and its own words lose their voice.

**Compare shares, soften the zeros a little, and look at the score of the smallest class first.**
