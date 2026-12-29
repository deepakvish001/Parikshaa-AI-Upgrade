Build a class that keeps every version of every prompt and remembers which version made which answer.

A guest shows an answer of the helpdesk: "Parking is free for all your cars." It is not. The prompt was changed and changed back, and nobody can say which text wrote that answer.

**Write the class `PromptBook`.**

- `save(name, text)` stores a text for the prompt `name` and returns its version number: 1, 2, 3 … for each name on its own. If this name already has a version with **exactly** this text, return that number and store nothing. A saved text is not used yet.
- `go_live(name, version)`: from now on this version is used. It may be an older one, and it always exists.
- `use(answer_id, name)`: an answer is made now. Return the text of the live version, and remember that the answer came from it. Without a live version return `None` and remember nothing new. If the same `answer_id` is used again, only the last time counts.
- `source(answer_id)` returns `{"name": …, "version": …}` for that answer, or `None` if you do not know it.
- `answers(name, version)` returns a list of the ids of all answers that came from this version, in any order.
