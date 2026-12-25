Ek film set par `reel[i]` frame `i` ki brightness hai. Editor ko frames `l` se `r` par kaam karna hai (1 se numbered, dono shaamil), aur director ko unhi frames ka purana backup chahiye.

**Function `open_window(reel, l, r)` likho** jo do 1-D arrays `(window, backup)` return kare, dono mein frames `l` se `r`:

- `window` `reel` se juda ho: `window` mein kiya badlav `reel` mein dikhe;
- `backup` alag ho: `reel` ya `window` ka koi baad ka badlav usme na pahunche.

`reel` ka dtype `int64` hai. Tumhara function koi value na badle. Call ke baad program `window` ke har element mein `d` jodta hai, phir `reel` aur `backup` print karta hai.
