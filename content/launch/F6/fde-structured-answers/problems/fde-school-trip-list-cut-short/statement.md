A school sent the travel desk a chat message with all the children of a trip. The model wrote them as JSON, but its answers have a length limit, and the text simply stopped: `... {"ref": "T31", "name": "Asha`. The desk closed the brackets by hand and booked a seat for "Asha" without a surname and without her nut allergy. The airline charged for the change.

**Write `whole_list(model)`.** It gets the whole list from the model, in several calls if needed.

`model.ask(have)` is one call. `have` is a list of the `ref`s that you already hold; send `[]` at first. It returns `{"text": ..., "cut": ...}`:

- `text` is one JSON object with the key `travellers`: a list of objects, each with its own `ref`. The model writes the travellers whose `ref` is not in `have`. Other keys can stand before and after the list, and a traveller can hold inner objects. Any text in it can contain brackets and quotes.
- `cut` is `False` when the text is complete. When it is `True`, the text was stopped at the limit, at **any** letter.

Do this:

1. From each reply take every traveller that arrived **whole**, up to its own closing bracket, as it is. Never take half a traveller, and do not repair one: the model will write it again.
2. The model sometimes writes a traveller again that you hold already. Keep the first one with each `ref`.
3. If the reply was not cut, you are finished: the list is complete.
4. If it was cut and brought **no new** traveller, stop. Another call would bring the same text. The list is not complete.
5. Otherwise ask again, with every `ref` that you hold, in the order in which you got them.

Return `{"travellers": [...], "complete": ...}`, the travellers in the order in which you got them, and `complete` as `True` or `False`.
