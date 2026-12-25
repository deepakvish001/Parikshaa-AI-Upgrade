Nagpur ki ek main road par `n` junctions hain, number `1` se `n` tak. Junction `i` ka **jam score** `s_i` hai. Score negative bhi ho sakta hai. Har junction par ek **record board** bhi hai. Wo board pichhli baar mitaye jaane ke baad se junction ka sabse bada score dikhata hai. Shuru me har board junction ka pehla score dikhata hai.

Shuru ke scores `k` lambai ke ek **pattern** me chalte hain: input sirf `s_1` se `s_k` deta hai, aur `i > k` ke liye `s_i = s_{i-k}` hai. Aapke function ke bahar ka code poori list pehle se bana deta hai.

Phir ek ke baad ek `q` events hote hain:

- `1 l r v`: `l` se `r` tak har junction ka score `v` se badalta hai (`v` negative ho sakta hai). Board tabhi badalta hai jab naya score us par likhe number se bada ho.
- `2 l r`: `l` se `r` tak ke boards mitaye jaate hain. Ab har board apne junction ka abhi wala score dikhata hai, chahe wo pehle se chhota ho.
- `3 l r`: control room poochta hai ki `l` se `r` tak ke boards par sabse bada number kya hai.

**Type 3 ke har event ka jawab do.**

Function `jamRecords(n, score, events)` likho (Python aur C me: `jam_records`) jo jawab kram se lautaye.
