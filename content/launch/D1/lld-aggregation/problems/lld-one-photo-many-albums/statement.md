**Write the classes `Photo` and `Album`**, so that a caption changed once is changed in every album that shows the photo.

`Photo(caption)`:

- `caption()` returns the caption, `setCaption(text)` changes it.

Two photos may have the same caption and are still two photos: compare the objects, not their words.

`Album()` starts empty:

- `add(photo)` puts the photo at the end and returns true; false if it is in this album already.
- `remove(photo)` takes it out and returns true; false if it is not in this album. Its note in this album is gone for good.
- `setNote(photo, text)` gives the photo a note **for this album only** (a second note replaces the first) and returns true; false if the photo is not in this album. The photo itself does not change.
- `captions()` returns one text for each photo, in album order: its note in this album if it has one, otherwise the photo's caption of this moment.
- `setCover(photo)` chooses the cover and returns true; false if the photo is not in this album.
- `cover()` returns the `Photo` object that was chosen. If none was chosen, or the chosen one was removed since, it is the first photo. It is null (`None` in Python) for an empty album.
- `copy()` returns a new album with the same photos, order, notes and chosen cover. The photos are the **same objects**, not copies. After that the two albums go their own ways: adding, removing, a note or a cover in one does not touch the other.

In Python the methods are `set_caption`, `set_note` and `set_cover`.
