Repair the function that lays a hospital's own settings over the common ones.

A chain keeps one file of **common** settings and, for each hospital, a small file with only what is different there. Since Salem was added in front of Erode, Dr. Kauser in Erode sees Salem's name and closing hour on her screens, though nothing of that stands in Erode's file. When the tool runs for Erode alone, all is well.

**Repair `settings_for(common, own)`.** It is called once for each hospital, always with the same `common`. **It must return** every setting of `common`, with the hospital's own value where `own` has one:

- A value can be a dict again, a *section*. A section in `own` is laid over the section in `common` in the same way, name by name, however deep. If `common` has no section there, take it as an empty one.
- A list is replaced as a whole.
- `null` (`None`) in `own` means that this hospital does not have the setting: its name is not in the result.

**Neither `common` nor `own` may be changed.** The tool prints the settings of all hospitals only after the last call, and then `common` itself.
