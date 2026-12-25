A help-line's voice menu is a binary tree of screens with numbers `1..n`, all different. A screen can have a **left** next screen, a **right** one, both or neither. The first screen is on level `0`, its next screens on level `1`, and so on.

The menu was lost, but a backup tool saved two lists.

- **Save list:** it writes a screen, then everything under one side, then everything under the other side. On an **even** level it goes left first; on an **odd** level it goes right first.
- **Sideways list:** for every screen, everything under its left, then the screen, then everything under its right. This is the same on every level.

**Rebuild the menu and give its screens level by level, from level 0 downwards, each level from left to right.**

Write the function `restoreMenu(saved, side)` (in Python and C: `restore_menu`).
