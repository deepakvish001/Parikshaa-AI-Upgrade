**`int route_line(char *out, int size, int seat, const char *name, int k, char *stop[])` likho.** Line hai: seat number kam se kam do digits mein, space, naam, colon, space, aur stops `>` se jude hue, jaise `07 Asha: Pune>Nashik`. Buffer mein sirf `size` bytes aate hain.

- `out` mein line ke pehle `size - 1` characters rakho (line chhoti ho to poori), phir `'\0'`. `out[size]` ya uske aage kabhi mat likho.
- **Poori** line ki length return karo, chahe uska sirf ek hissa hi fit hua ho.

Stop beech mein bhi kat sakta hai. `main` tumhara result print karta hai aur buffer ke baad ke bytes check karta hai; wo likha hua hai.
