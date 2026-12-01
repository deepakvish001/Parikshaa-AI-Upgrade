Abhi array ko 1-based rakho: values `a[1]` se `a[n]` tak hain. `n + 1` size ka ek naya array `pre` banao:

- `pre[0] = 0`. Ye kisi bhi element ka jod nahi, yaani khaali jod hai.
- `pre[i] = pre[i-1] + a[i]`, `i` ke liye 1 se `n` tak.

To `pre[i]` pehle `i` elements ka jod hai: `a[1] + a[2] + ... + a[i]`. Har nayi entry apne se pehle wali ko dobara use karti hai. Poora array 1 pass me banta hai: O(n) time aur O(n) extra memory.

Meena ki chai ki dukaan lo. Wo 8 dinon me biki cups likhti hai:

| i | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|---|
| a[i] | - | 12 | 9 | 15 | 7 | 20 | 11 | 8 | 14 |
| pre[i] | 0 | 12 | 21 | 36 | 43 | 63 | 74 | 82 | 96 |

`pre` ko taxi ke meter ki tarah padho. Wo safar ke saath sirf upar ginta hai. `pre[5] = 63` ka matlab pehle 5 dinon me 63 cups bike. `pre[8] = 96` saare 8 dinon ka jod hai.

Extra `pre[0]` kyun rakhein? Ye ek special case hata deta hai. Iske bina, din 1 se shuru hone wali range ko apna alag `if` chahiye. Iske saath, har range ek hi formula use karti hai, jaisa agla section dikhata hai.

2 chhoti baatein tumhara kaam jaanchne me madad karti hain. Pehli, `pre[n]` poore array ka jod hai. Doosri, agar saari values 0 ya usse zyada hain, to `pre` kabhi neeche nahi jaata. Aise data par `pre` neeche jaaye, to tumhare loop me bug hai.

C++ ise `<numeric>` ke `partial_sum` se bhi bana sakta hai, aur Java me `Arrays.parallelPrefix` hai. Pehle loop khud likho, taaki pata ho library theek kya karti hai. Loop dono bhashaon me 1 line ka hai.

> **Note:** `pre` me `n + 1` entries hain, `n` nahi. Ise size `n` ka banana ek aam crash hai, kyunki tab `pre[n]` bounds ke bahar hai.
