**Har type `3` event ke liye `l` se `r` ke boards par sabse bada number print karo.** `n` junctions me har ek ka **jam score** `s_i` (negative bhi) aur ek **record board** hai jo pichhle wipe ke baad ka sabse bada score dikhata hai. Shuru me pehla score.

Pehle scores `k` lambai me dohrate hain: sirf `s_1` se `s_k` diye hain, aur `i > k` ke liye `s_i = s_{i-k}`; list bahar ka code banata hai.

`q` events:

- `1 l r v`: scores `l` se `r` `v` se badalte hain (negative bhi). Board tabhi badalta hai jab naya score usse bada ho.
- `2 l r`: boards `l` se `r` wipe: ab har ek abhi ka score dikhata hai, chahe chhota ho.
- `3 l r`: sawaal.

`jamRecords(n, score, events)` likho (Python aur C me: `jam_records`) jo jawab kram se lautaye.
