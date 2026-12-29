Marks table ke har column ka average nikaalo, sirf uske finite values se.

**`subject_averages(marks)` likho.** `marks` 2-D float array hai jisme `n` rows (bachche) aur `d` columns (subjects) hain. Do tarah ke cell marks nahi hain, unhe chhod do:

- `nan`: bachcha absent tha.
- `inf` ya `-inf`: kharab cell.

Aisa ek cell seedhe jod ko bigaad deta hai: `80 + nan` ka jawab `nan` hai, aur `80 + inf` ka `inf`.

`d` lambai ke do 1-D arrays **return karo**:

1. har column ka average, uske **finite** values par;
2. column me kitne finite values hain.

0 mark asli mark hai. Jis column me ek bhi finite value nahi, uska average `0.0` aur ginti 0 hai. Input ko mat badalna.
