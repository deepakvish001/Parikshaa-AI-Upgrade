**`n` parts ko capacity `C` wale boxes me pack karne ke baare me kind 2 aur 3 ki queries ke jawab do.**

- Part `i` ka weight `w_i` hai. Parts left se right **ek khule box** ke saath daale jaate hain.
- Agla part khule box me fit ho to usme jata hai. Warna box hamesha ke liye band hota hai aur part naye box me jata hai.
- **Part `l` se run** bina kisi khule box ke shuru hota hai, to part `l` box number 1 kholta hai.

`q` queries kram se process karo:

- `1 p x`: part `p` ka weight `x` ho jata hai.
- `2 l r`: part `l` se run parts `l ... r` pack karta hai. Kitne boxes lagte hain?
- `3 l k`: part `l` se run line ke end tak jata hai. Box number `k` me **sabse pehla** part kaunsa jata hai? `k` se kam boxes lagein to `-1`.

Function `runPacker(C, w, queries)` likho (Python aur C me: `run_packer`).
