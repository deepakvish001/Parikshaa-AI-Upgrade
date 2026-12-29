**Function `open_window(reel, l, r)` likho** jo do 1-D arrays `(window, backup)` return kare, dono me `reel` ke frames `l` se `r`, jahan `reel[i]` frame `i` hai (1 se numbered, dono shaamil):

- `window` `reel` se juda ho: `window` me kiya badlav `reel` me dikhe;
- `backup` alag ho: `reel` ya `window` ka koi baad ka badlav usme na pahunche.

`reel` ka dtype `int64` hai. Tumhara function koi value na badle. Call ke baad program `window` ke har element me `d` jodta hai, phir `reel` aur `backup` print karta hai.
