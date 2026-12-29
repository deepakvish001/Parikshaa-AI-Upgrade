Get a whole list of travellers from a model whose replies are cut off at a length limit, in several calls if needed.

A school sent a travel desk all the children of a trip. The model's text simply stopped: `... {"ref": "T31", "name": "Asha`. The desk closed the brackets by hand and booked "Asha" without her surname and her nut allergy.

**Write `whole_list(model)`.** `model.ask(have)` is one call. `have` is a list of the `ref`s that you already hold; send `[]` at first. It returns `{"text": ..., "cut": ...}`:

- `text` is one JSON object with the key `travellers`: a list of objects, each with its own `ref`. The model writes the travellers whose `ref` is not in `have`. Other keys can stand before and after the list, and a traveller can hold inner objects. Any text in it can contain brackets and quotes.
- `cut` is `True` when the text was stopped at the limit, at **any** letter, and `False` when it is complete.

After each reply:

1. Take every traveller that arrived **whole**, up to its own closing bracket, as it is. Never take or repair half a traveller: the model will write it again.
2. The model sometimes repeats a traveller. Keep the first one with each `ref`.
3. If the reply was not cut, stop: the list is complete.
4. If it was cut and brought **no new** traveller, stop: the list is not complete.
5. Otherwise ask again, with every `ref` that you hold, in the order in which you got them.

**Return `{"travellers": [...], "complete": ...}`**: the travellers in the order in which you got them, and `True` or `False`.
