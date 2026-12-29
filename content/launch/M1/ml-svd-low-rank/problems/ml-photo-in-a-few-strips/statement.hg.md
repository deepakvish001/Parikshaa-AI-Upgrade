Har byte limit ke liye tay karo ki photo plain bhejni hai ya low-rank strips me, aur bytes aur error batao.

Photo me `m` rows aur `n` columns pixels hain, har ek 0 se 255 tak.

- **Plain:** har pixel bheja jaata hai, har ek `pix` bytes. Photo bilkul sahi pahunchti hai.
- **Strips:** strip matlab ek strength, `m` row numbers aur `n` column numbers. Wo picture $\text{strength} \cdot row_i \cdot col_j$ banati hai, aur strips jud jaati hain. Strip ke saare $1 + m + n$ numbers bheje jaate hain, har ek `num` bytes.

$k$ strips ke saath hamesha wahi chuno jinka jod $P$ photo $A$ ke sabse paas ho. **Error per pixel** hai

$$E = \sqrt{\frac{1}{m \, n} \sum_{i, j} (A_{ij} - P_{ij})^2}$$

$P$ round nahi hota. $k = 0$ par sab zeros.

`B` bytes ki limit par: plain photo aa jaaye to plain bhejo. Nahi to jitni strips aa sakein bhejo, par $\min(m, n)$ se zyada kabhi nahi, kyunki tab picture exact hai.

**`strip_report(photo, pix, num, budgets)` likho.** `photo` `(m, n)` float array hai aur `budgets` `q` limits ka 1-D integer array.

**Lambai `q` ke teen arrays return karo:** strips ki ginti (plain ke liye `-1`), bheje bytes, aur error per pixel (plain ke liye 0).
