Turn a chat log into a list for the model in which the roles `user` and `assistant` come **turn by turn**.

At the Lotus Lawn a guest types three messages before anyone answers, entries arrive late, and the staff leaves notes in between. The model's service refuses such a list.

**Write `to_turns(log)`.** Each entry has `at` (seconds), `who` and `text`. `who` is one of:

- `guest`: becomes the role `user`;
- `helper`: an earlier reply of the model, becomes `assistant`;
- `staff`: a person's reply, becomes `assistant` too, with `(staff) ` put in front of its text;
- `note`: for the staff only, never goes to the model.

1. Put the entries in the order of `at`. Entries with the same `at` keep their order in the log.
2. Leave out the notes, and every entry whose text is empty or only white space.
3. Neighbours with the same role become one turn, their texts joined by `\n`.
4. Leave out an assistant turn at the beginning.
5. If the last turn is not the guest's, nobody waits for an answer: return `[]`.

**Return a list of dicts with `role` and `content`.**
