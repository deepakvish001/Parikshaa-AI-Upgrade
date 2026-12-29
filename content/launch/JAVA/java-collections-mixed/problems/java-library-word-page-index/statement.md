Write the class `Index` over booklets, each with an id and some words.

- `boolean add(int id, List<String> words)`: add a booklet; a word may repeat inside it. `false`, changing nothing, if the id is already there.
- `boolean remove(int id)`: remove a booklet, or `false` if none.
- `String find(String word)`: how many booklets hold the word, then the smallest ids, at most 3, separated by spaces.
- `String prefix(String start)`: at most 3 words, smallest first, that start with `start` and are in some booklet, each as `word:count`, separated by spaces; `-` if none.
- `String both(String a, String b)`: how many booklets hold both words, then the smallest such id if there is one.

A question must not change the index.
