Pata karo ki do padosi entries ki kaunsi adla-badli corners ki list ko simple polygon bana deti hai.

List me corners boundary par kram se hain. **Simple polygon** ka matlab: jo do sides padosi nahi hain unka koi common point nahi, aur do padosi sides me sirf unka shared corner common hota hai.

Zyada se zyada **ek** padosi jodi ki jagah badli gayi thi. Aakhri aur pehli entry bhi padosi maani jaati hain.

**Lautao:**

- `0` agar list pehle se simple polygon hai.
- Warna sabse chhota `k` jisme entries `k` aur `k+1` badalne se simple polygon bane (`k = n` matlab entries `n` aur `1`).
- `-1` agar aisi koi adla-badli kaam na kare.

Function `swappedPair(x, y)` likho (Python aur C me: `swapped_pair`). Entries 1 se numbered hain.
