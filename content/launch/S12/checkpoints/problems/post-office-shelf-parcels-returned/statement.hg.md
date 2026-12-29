**Type `2` ki requests ka jawab do: ghante `l` se `r` ke baad shelf par kitne parcels hain, aur kitne lautaye gaye.**

Shelf par zyada se zyada `c` parcels aate hain. `n` ghante hain, aur ghante `i` ka ek number `a[i]` hai:

- Agar `a[i] ≥ 0` hai, to `a[i]` parcels aate hain. Jab tak jagah hai, wo shelf par rakhe jaate hain. **Jo parcel fit nahi hota wo lauta diya jaata hai.**
- Agar `a[i] < 0` hai, to `-a[i]` parcels le jaaye jaate hain, ya shelf par kam hon to saare.

Tumhe `q` requests milti hain, isi kram me:

- `1 i v`: ab se `a[i]` ki value `v` hai.
- `2 l r x`: maan lo ghante `l` se theek pehle shelf par `x` parcels hain, aur ghante `l, l+1, ..., r` chalte hain. **Batao ki aakhir me shelf par kitne parcels hain, aur kitne parcels lautaye gaye.**

Type `2` ki request kuch nahi badalti.

Function `shelfReport(n, c, a, requests)` likho (Python aur C me: `shelf_report`) jo type `2` ki requests ka jawab de.
