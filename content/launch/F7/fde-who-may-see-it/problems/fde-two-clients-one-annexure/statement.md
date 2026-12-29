At night the firm answers the questions that its clients left on the portal. To save money several questions go to the model together, in one **pack**. Last night a sugar mill's reply quoted the bank papers of a hotel. Both clients had sent a file called `annexure-1.pdf`.

**Write `pack(questions, files, limit)`.** Return `{"packs": [...], "refused": [...]}`.

- `files` is a list of `{"client", "name", "words"}`; `words` is the file's length. When `client` is `null` (`None`), the file belongs to the firm itself (court rules, forms) and may be used for every client. Two clients may have files of the same name, and so may a client and the firm. No owner has two files of one name.
- `questions`, in the order they came, is a list of `{"client", "id", "files"}`. The `id` is the client's own number, so two clients can both have a question 1. `files` are the names of the files it needs.

**Which file is meant:** the client's own file of that name, or, if there is none, the firm's. If there is neither, refuse the question with the reason `"not found"`, **also when another client has such a file**. That a name exists at someone else's is nobody's business.

**A pack holds one client only.** Its length is the sum of the `words` of its files, each file counted **once** however many questions need it. It must not be over `limit`. If a question is longer than `limit` by itself, refuse it with `"too long"`.

Take the questions in order. Put each into the **newest pack of its client** if the pack stays within `limit`; otherwise begin a new pack for this client. Older packs are not looked at again. Packs of other clients may have begun in between.

A pack is `{"client", "questions", "files", "words"}`: the IDs of its questions in order, the names of its files, sorted, and its length. Packs are listed in the order in which they began. An entry of `refused` is `{"client", "id", "why"}`, in the order of the questions.
