Ek **epoch** matlab saari training rows par ek poora chakkar. Rows `size` ke batches mein li jaati hain, aur har batch ek **step** hai. Training book mein har step ka ek number likha hai: us batch ki rows ka **mean** loss.

Epoch ka aakhri batch baaki se chhota ho sakta hai. Isliye batch means ka seedha average epoch ka mean loss nahi hai: chhote batch ki row apne hisse se zyada gini jaayegi.

**`epoch_book(n, size, keep_last, epochs, losses, step)` likho.**

- `n` rows ki ginti hai. `keep_last` `True` ho to epoch ke ant mein bachi rows se ek aakhri, chhota batch banta hai. `False` ho to wo us epoch mein use nahi hoti.
- `losses` 1-D float array hai, jisme har step ka mean loss hai, epoch dar epoch.
- `step` ek step ka number hai, jo poori training mein 1 se gina jaata hai.

Teen cheezein return karo:

1. ek epoch mein steps ki ginti;
2. `epochs` lambai ka array: har epoch ke liye un rows ka mean loss **jo usme use hui**;
3. pair `(epoch, batch)`: step `step` kahan aata hai. Dono 1 se gine jaate hain.
