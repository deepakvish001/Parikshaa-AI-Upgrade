Narmada hostel apne students ko saalana group photo ke liye bhej raha hai. Photographer, Joseph uncle, hostel ki har wing ko ek hi tarah sajate hain: **median height** wala student beech me khada hota hai, aur us height ke paas ke sab log uske aas-paas beech wali row me.

Gate par laga naya laser height meter heights **micrometres** me naapta hai (1 millimetre 1000 micrometres hai), to 1.65 metre ka student 1650000 padhta hai.

`n` students ki wing ke liye heights badhte kram me sort karo aur 1 se number do. **Lower median** position `(n + 1) / 2` wali height hai, neeche round karke. Odd `n` ke liye ye beech wali height hai. Even `n` ke liye do beech wali heights hain, aur lower median unme **chhoti** wali hai.

Joseph uncle ek number `d` bhi dete hain. Height `h` wala student beech wali row me jaata hai agar `|h - m| ≤ d`, jahan `m` lower median hai. Jo student theek `d` door hai, wo **gina jaata hai**. Median student bhi gina jaata hai.

**Har wing ke liye lower median aur beech wali row ke students ki ginti print karo.**

Do functions likho:

- `lowerMedian(a)` (Python aur C me: `lower_median`; C me ye `n` bhi leta hai) **random pivot** wale **quickselect** se lower median lautaye. Ye `a` ka kram badal sakta hai.
- `countWithin(a, m, d)` (Python aur C me: `count_within`; C me ye `n` bhi leta hai) lautaye ki kitni heights `m` se zyada se zyada `d` door hain.

Kuch wings sorted kram me di gayi hain, kuch ulte kram me, kuch me sabse lamba student pehle aur baaki sorted, aur kuch me har student ki height ek hi hai. Tumhara quickselect in sab par tez rehna chahiye.
