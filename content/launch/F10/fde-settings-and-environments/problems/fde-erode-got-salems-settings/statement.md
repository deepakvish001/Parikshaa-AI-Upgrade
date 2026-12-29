The chain keeps one file of **common** settings and, for each hospital, a small file with only what is different there. Your setup tool lays the small file over the common one and prints the full settings for every hospital, one after the other.

It worked while there was one hospital in the list. Since Salem was added in front of Erode, Dr. Kauser in Erode reports that her screens carry Salem's name and that her pharmacy closes at Salem's hour, though nothing of that stands in Erode's file. When she runs the tool for Erode alone, all is well.

**Repair `settings_for(common, own)`.** It is called once for each hospital, always with the same `common`. What it must return:

- Every setting of `common`, with the hospital's own value where `own` has one.
- A value can be a dict again, a *section*. A section in `own` is laid over the section in `common` in the same way, name by name, however deep. If `common` has no section there, take it as an empty one.
- A list is replaced as a whole.
- `null` (`None`) in `own` means that this hospital does not have the setting: its name is not in the result.

**Neither `common` nor `own` may be changed.** The tool prints the settings of all hospitals only after the last call, and then `common` itself.
