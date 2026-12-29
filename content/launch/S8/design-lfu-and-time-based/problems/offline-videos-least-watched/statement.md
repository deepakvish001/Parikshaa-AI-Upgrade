Design a cache that, when full, removes the least used video, breaking ties by oldest use.

The app keeps only `slots` videos downloaded. For each it remembers the minute where you stopped, and how many times it was **used**.

- `download(video, minute)`: save the video with this minute. If it is already there, replace the minute; this is one more use. If it is new and all `slots` are full, first remove the video with the **fewest uses**; among those, the one whose last use is the **oldest**. A new video starts with 1 use. Return the number of the removed video, or `-1` if nothing was removed.
- `resume(video)`: if the video is downloaded, this is one more use, and return its minute. Otherwise return `-1` and change nothing.

A removed video forgets its count. If downloaded again, it starts at 1.

**Write the class `OfflineShelf`** with the constructor `OfflineShelf(slots)` and these two methods, each in O(1) average time. In Python the names are the same (C also: `shelf_new`).
