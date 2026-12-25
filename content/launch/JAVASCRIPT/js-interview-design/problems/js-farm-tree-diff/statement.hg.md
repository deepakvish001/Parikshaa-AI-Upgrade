Ek farm apne khet, sheds aur faslein screen par dikhata hai. Screen `{ tag, key, value, children }` nodes ka tree hai. Sirf badla hua hissa dobara banane ke liye purane tree ko naye tree se compare karna hai.

**`diff(oldTree, newTree)` likho** aur strings ka array return karo, yaani patches, neeche diye order mein.

**Naam.** Key wale child ka naam uski key hai. Jis child ki `key` `null` hai uska naam `#0`, `#1`, … hai: use usi parent ke sirf **bina** key wale children mein gina jaata hai. Ek parent ka purana child aur naya child ek hi child hain agar unka naam ek hai. Root ka path `/` hai; child ka path parent ka path, phir naam, beech mein `/` (`/north/#0`).

**Do same nodes ko compare karna**, path `p` par:

1. Unke tags alag hain to `REPLACE p` jodo aur andar aage mat dekho.
2. Values alag hain to `TEXT p v` jodo, jahan `v` nayi value hai.
3. Har purane child ke liye jiska naam naye node mein nahi hai, purane order mein, `REMOVE c` jodo (`c` child ka path hai).
4. Naye children par left se right chalo. Ek number `last` rakho, shuru mein `-1`. Naya naam: `INSERT c i` jodo, jahan `i` naye children mein uska index hai. Jaana hua naam, jiska sabhi purane children mein purana index `j` hai: agar `j < last` to `MOVE c i` jodo, warna `last = j` karo. Phir dono children ko inhi rules se compare karo.

Dono roots hamesha ek hi node hain.
