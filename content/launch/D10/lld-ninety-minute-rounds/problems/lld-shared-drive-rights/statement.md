**Write the class `Drive`**, which keeps folders and files and decides who may read or change them.

The interface `Clock` is given: `now()` returns the minute. Make a drive with `Drive(clock)`. Item names are unique in one drive, folders and files together. There are three rights: `write` includes `read`, and `none` allows nothing.

**Which right a user has on an item.** The owner of the top folder has `write` on everything under it, always. For others, look at the item, then its folder, and so on upwards: the first one shared with that user decides. If there is none, the right is `none`.

These return true, or false when refused (and then nothing changes):

- `openSpace(user, folder)` makes a top folder owned by `user`. Refused if the name is in use.
- `addFolder(user, item, folder)`, `addFile(user, item, folder)` need `write` on `folder` and a new name.
- `share(user, item, other, right)` sets the right of `other` on `item`, in place of an earlier one there. Only the owner may call it, and not for the owner's own name.
- `move(user, item, folder)` needs `write` on both. Refused for a top folder, and when `folder` is `item` or is inside it. What was shared on the item stays on it.
- `remove(user, item)` needs `write`. All that is inside goes too, with every link to it. The names are free again.
- `can(user, item, right)`: does the user have `read` or `write` there?
- `cutLink(user, link)` ends a link, even one whose minutes are over. Only its maker or the item's present owner may do it, also after its time is over; a second cut is refused.

An unknown item or link, or a file given as `folder`, is refused too.

- `makeLink(user, item, right, minutes)` needs that right on the item. It returns `link1`, `link2` and so on, or `""` when refused; a refusal uses no number.
- `canByLink(link, item, right)`: a link works on its item and all that is inside it now, for less than `minutes` minutes after it was made. It never gives more than **its maker has on the asked item at this moment**.
- `namesIn(user, folder)` returns the names directly inside that the user can read, in alphabetical order. The list is empty if the user cannot read the folder.

In Python: `open_space`, `add_folder`, `add_file`, `cut_link`, `make_link`, `can_by_link`, `names_in`.
