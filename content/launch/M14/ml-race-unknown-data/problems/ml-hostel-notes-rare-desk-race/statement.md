A big hostel gets short complaint notes, and each one must go to one of `k` desks: mess, water, lights and so on, numbered `0` to `k - 1`. To keep the writers private, every word was replaced by a code word, the same one each time.

Last year's notes come with the desk that handled them. One desk gets most of the notes and the quiet desks get only a handful. Most of the words in a note are everyday words that turn up at every desk, and now and then a note uses a word that belongs to another desk.

The warden tried two things: sending each note to the busiest desk, and copying the desk of the old note that shares the most words. The quiet desks were angry both times.

**Write `route_notes(notes, desk, k, fresh)`.** `notes` and `fresh` are lists of notes, a note is a list of words, and `desk` is an array with the desk of each old note. Return one desk number for each fresh note.

Every desk counts the same, however few notes it gets. For desk $c$, let $h_c$ be the notes you sent there rightly, $s_c$ all notes you sent there and $r_c$ all notes that belong there:

$$F_c = \frac{2 h_c}{s_c + r_c} \qquad \text{score of a case} = \frac{1}{k} \sum_{c=0}^{k-1} F_c$$

Each desk has at least 3 of the fresh notes. The score of a file is the plain mean over its cases.

**The bar: a file score of at least `0.7`.** Any method is allowed, and your output need not match the one shown. Every case has its own words and its own busy desk.

The program around your function reads the cases and prints your answers.
