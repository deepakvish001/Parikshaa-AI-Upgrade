You get a **stock** of letter stickers and some **poster texts**. For each poster, say if the stock is enough, and if not, how many stickers are missing.

- The stock is one long line of lowercase letters, where every letter is one sticker. If the stock line has three `a`, the shop has three `a` stickers.
- A poster is a line of lowercase words with single spaces. A space needs **no sticker**; every letter needs one sticker of that letter.

Check every poster on its own. For each poster the stock is **full again**: what one poster would use is not taken away from the next.

For each poster:

- if the stock has enough stickers of every letter, print `YES`;
- otherwise print `NO` and the **total number of extra stickers** the shop must buy for that poster. If the poster needs 3 `b` and the stock has 1, that is 2 extra `b`; the extras of all letters are added up.

**For each poster, print YES, or NO and the number of extra stickers needed.**

The stock and every poster are whole lines. A poster does not start or end with a space.

The starter code gives only the skeleton. You write the reading, the solving and the printing.
