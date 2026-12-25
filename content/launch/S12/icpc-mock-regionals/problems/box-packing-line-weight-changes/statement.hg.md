`n` parts ek line me khade hain. Part `i` ka weight `w_i` hai. Ek packing arm unhe boxes me daalta hai, aur har box me kul weight zyada se zyada `C` aa sakta hai.

Arm parts par left se right kaam karta hai aur **ek khula box** rakhta hai. Agla part khule box me fit ho to usme jata hai. Warna box hamesha ke liye band hota hai aur part naye box me jata hai.

**Part `l` se run** bina kisi khule box ke shuru hota hai, to part `l` box number 1 kholta hai.

`q` queries kram se process karo:

- `1 p x`: part `p` ka weight `x` ho jata hai.
- `2 l r`: part `l` se run parts `l ... r` pack karta hai. Kitne boxes lagte hain?
- `3 l k`: part `l` se run line ke end tak jata hai. Box number `k` me **sabse pehla** part kaunsa jata hai? `k` se kam boxes lagein to `-1`.

**Kind 2 aur 3 ki queries ke jawab do.**

Function `runPacker(C, w, queries)` likho (Python aur C me: `run_packer`).
