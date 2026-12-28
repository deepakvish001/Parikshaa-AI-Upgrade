In a hostel chat the same Hindi word is typed as `nahi`, `nahin`, `nahee` and `nahiii`. For a model these are four different words. We want one spelling for each, and it should be the one people use most.

First each word gets a **key**, made by these five rules, each used once, in this order:

1. A run of two or more `e` becomes one `i`. A run of two or more `o` becomes one `u`.
2. Every `ph` becomes `f`, then every `w` becomes `v`, and every `z` becomes `j`.
3. After one of the letters `b c d g j k t`, the whole run of `h` that follows it is dropped.
4. Every run of the same letter becomes one letter.
5. If the word now has 4 or more letters and ends with a vowel (`a e i o u`) and then `n`, that `n` is dropped.

For example `theek` goes to `thik`, then to `tik`. The key is only a label for the group; nobody has to like how it looks.

Words with the same key are one **group**. Every word of the group is changed to the group's most frequent spelling in the chat. If several spellings are equally frequent, take the shortest; if they are still equal, the first in alphabetical order.

Some words look alike but mean different things, such as `hai` and `hain`. The words in `keep` are **left out completely**: they stay as they are, and they are not counted in any group.

**Write `one_spelling(words, keep)`.** `words` is the chat as a list of words and `keep` a list of words. Return `(new_words, changed, spellings)`: the new list in the same order, the number of places where the word is different from before, and the number of different words in the new list.
