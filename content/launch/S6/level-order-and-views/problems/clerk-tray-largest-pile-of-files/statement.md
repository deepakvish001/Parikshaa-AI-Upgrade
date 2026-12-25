In an office, files are linked like a tree. Every file may point to a left file and a right file. A clerk clears them with one tray, starting with the top file in his hand.

- While he holds a file, he puts it on the tray and picks up its **left** file.
- When there is no file to pick up, he takes the **last file put** on the tray and signs it. Then he picks up its **right** file.
- He stops when his hand and the tray are both empty.

**Find the largest number of files that are ever on the tray together, and the number of the file he put on top at the first moment the tray became that full.**

Write the function `trayPeak(root)` (in Python and C: `tray_peak`) that returns these two numbers as a list.
