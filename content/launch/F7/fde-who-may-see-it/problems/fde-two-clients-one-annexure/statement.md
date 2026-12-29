**Write `pack(questions, files, limit)`: group the questions of many clients into packs for the model, one client in each pack.**

To save money a law firm sends several questions together. One client's reply quoted another's papers: both had sent a file called `annexure-1.pdf`.

- `files` is a list of `{"client", "name", "words"}`; `words` is the file's length. When `client` is `null` (`None`), the file is the firm's own and may be used for every client. Different owners may have files of the same name; one owner never has two.
- `questions`, in the order they came, is a list of `{"client", "id", "files"}`. `files` are the names of the files it needs. Two clients can both have a question 1.

Rules:

1. **Which file:** the client's own file of that name, or, if there is none, the firm's. If there is neither, refuse the question with `"not found"`, **also when another client has such a file**.
2. **A pack's length** is the sum of the `words` of its files, each file counted **once**. It must not be over `limit`. A question that is longer than `limit` by itself is refused with `"too long"`.
3. Take the questions in order. Put each into the **newest pack of its client** if the pack stays within `limit`; otherwise begin a new pack for this client. Older packs are not looked at again. Packs of other clients may have begun in between.

**Return `{"packs": [...], "refused": [...]}`:**

- a pack is `{"client", "questions", "files", "words"}`: the IDs of its questions in order, the names of its files, sorted, and its length. Packs stand in the order in which they began;
- an entry of `refused` is `{"client", "id", "why"}`, in the order of the questions.
