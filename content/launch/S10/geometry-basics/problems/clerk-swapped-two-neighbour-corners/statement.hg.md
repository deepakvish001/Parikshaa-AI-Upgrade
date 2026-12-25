Ek clerk ne purane register se baag ke plot ke corners, boundary par ghoomte hue, copy kiye. Sahi boundary ek **simple polygon** hoti hai: jo do sides padosi nahi hain unka koi bhi common point nahi, aur do padosi sides me sirf unka shared corner common hota hai.

Clerk ne shayad **ek** galti ki: list ki do paas-paas wali entries ki jagah badal di. Aakhri aur pehli entry bhi paas-paas maani jaati hain.

**Batao kaunsi adla-badli list ko theek karti hai.** Lautao:

- `0` agar likhi hui list pehle se simple polygon hai.
- Warna sabse chhota `k` jisme entries `k` aur `k+1` badalne se simple polygon bane (`k = n` matlab entries `n` aur `1`).
- `-1` agar aisi koi adla-badli kaam na kare.

Function `swappedPair(x, y)` likho (Python aur C me: `swapped_pair`) jo ye number lautaye. Entries 1 se numbered hain.
