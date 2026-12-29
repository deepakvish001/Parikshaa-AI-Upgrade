Har step ke batch means se har epoch ka sahi mean loss nikaalo.

Ek **epoch** saari training rows par ek chakkar hai, `size` ke batches mein; har batch ek **step** hai. Tumhe har step ka **mean** loss diya hai. Epoch ka aakhri batch chhota ho sakta hai, isliye batch means ka seedha average galat hai.

**`epoch_book(n, size, keep_last, epochs, losses, step)` likho.**

- `n` rows ki ginti hai. `keep_last` `True` ho to epoch ke end mein bachi rows ka ek aakhri chhota batch banta hai. `False` ho to wo us epoch mein use nahi hoti.
- `losses` 1-D float array hai jisme har step ka mean loss hai, epoch ke baad epoch.
- `step` ek step ka number hai, poori training mein 1 se gina hua.

**Return karo** teen cheezein:

1. ek epoch mein steps ki ginti;
2. `epochs` lambai ka array: har epoch ke liye un rows par mean loss **jo use hui**;
3. ek pair `(epoch, batch)` jo batata hai ki step `step` kahan ka hai. Dono 1 se gine jaate hain.
