The Lotus Lawn answers its guests on a phone chat. A model writes most replies, and Meena from the office steps in now and then. The chat's log does not look like a tidy conversation: a guest types three short messages before anyone answers, the network delivers entries late, and the staff leaves notes for each other in between. The model's service refuses such a list: it wants the roles `user` and `assistant` **turn by turn**.

**Write `to_turns(log)`.** Each entry has `at` (seconds), `who` and `text`. `who` is one of:

- `guest`: becomes the role `user`;
- `helper`: an earlier reply of the model, becomes `assistant`;
- `staff`: a person's reply to the guest, becomes `assistant` too, with `(staff) ` put in front of its text, so that the model knows that a person promised it;
- `note`: for the staff only. It never reaches the model.

Do this:

1. Put the entries in the order of `at`. Entries with the same `at` keep their order in the log.
2. Leave out the notes, and every entry whose text is empty or only white space.
3. Neighbours with the same role become one turn, their texts joined by `\n`.
4. The list must begin with a guest: leave out an assistant turn at its beginning.
5. If the last turn is not the guest's, nobody waits for an answer: return `[]`.

Return a list of dicts with `role` and `content`.
