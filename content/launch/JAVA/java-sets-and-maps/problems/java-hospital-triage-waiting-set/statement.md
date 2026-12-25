In a hospital emergency room every waiting patient has a severity number: larger means more serious. Two doctors call patients. A patient's **place in the queue** is fixed by when they were added.

**Write the class `Triage`** with these methods:

- `void add(String id, int severity)`: a new patient starts waiting.
- `void change(String id, int severity)`: the severity changes. The patient keeps the old place in the queue. Ignore an `id` that is not waiting.
- `void leave(String id)`: the patient goes home. Ignore an `id` that is not waiting.
- `String next()`: the senior doctor calls the most serious patient; among equals, the one added first.
- `String gentle(int s)`: the junior doctor calls, among patients with severity **at least** `s`, the one with the **lowest** severity; among equals, the one added first.

`next` and `gentle` remove the patient and return the `id`, or `"none"` if nobody fits.
