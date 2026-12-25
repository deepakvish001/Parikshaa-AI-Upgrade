The library builds an index of its booklets. Each booklet has an id and some words. Booklets arrive and are thrown away, and readers ask which booklets hold which words.

**Write the class `Index`** with these methods:

- `boolean add(int id, List<String> words)` adds a booklet. A word may repeat inside it. It returns `false`, and changes nothing, if the id is already there.
- `boolean remove(int id)` removes a booklet, or returns `false` if there is none.
- `String find(String word)` returns how many booklets hold the word, followed by the smallest ids, at most 3, separated by spaces.
- `String prefix(String start)` returns at most 3 words, smallest first, that start with `start` and are in some booklet, each as `word:count` and separated by spaces. It returns `-` if there is none.
- `String both(String a, String b)` returns how many booklets hold both words, then the smallest such id if there is one.

A question must not change the index.
