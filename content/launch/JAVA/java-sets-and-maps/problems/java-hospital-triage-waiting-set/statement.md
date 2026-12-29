Write the class `Triage` for an emergency waiting room; a larger severity is more serious, and a patient's **place in the queue** is fixed by when they were added.

- `void add(String id, int severity)`: a new patient starts waiting.
- `void change(String id, int severity)`: change severity, keeping the old place. Ignore an `id` not waiting.
- `void leave(String id)`: the patient goes home. Ignore an `id` not waiting.
- `String next()`: the most serious patient; among equals, the one added first.
- `String gentle(int s)`: among patients with severity **at least** `s`, the one with the **lowest**; among equals, the one added first.

`next` and `gentle` remove the patient and return the `id`, or `"none"` if nobody fits.
