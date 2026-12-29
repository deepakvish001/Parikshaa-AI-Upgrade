Bahut alag lengths wali rows par bina padding ke simple RNN chalao: har step par sirf un rows ko chhuo jinme abhi shabd bacha hai.

Shabd ek array `tokens` me hain, shape `(S, D)`: pehle row 0 ke saare shabd, phir row 1 ke, aur aage aise hi. Row `i` me `lengths[i]` shabd hain, 0 bhi ho sakte hain.

1. **Order.** Rows ko length se sort karo, sabse lambi pehle. Barabar length wali rows apna original order rakhti hain.
2. **Sizes.** Step $s$ (0 se) me utni live rows hain jitni rows ki length $s$ se badi hai. Jab tak koi row live hai, steps chalte hain.
3. **Pack.** Shabdon ko use hone ke order me likho: step dar step, aur step ke andar rows ke sorted order me. Har entry `tokens` me us shabd ki jagah hai.
4. **Run.** Har row zeros wale state se shuru hoti hai aur apne shabd order me $h = \tanh(x W + h_{prev} U + b)$ se padhti hai.
5. **Saved.** Padded run `N` guna sabse lambi length row-steps karta hai. Gino ki unme se kitne packed run nahi karta.

**`shrinking_run(tokens, lengths, W, U, b)` likho.** `W` `(D, H)` hai, `U` `(H, H)`, `b` `(H,)`. **Return karo:**

- `order`: `N` row numbers;
- `sizes`;
- `pack`: `S` jagahen;
- `saved`: ek integer;
- `last`: shape `(N, H)`, har row ka aakhri state, **rows ke original order me**.

Khaali row zeros par khatam hoti hai. Inputs ko mat badalna. Tests me aise batches hain jahan padded table bahut badi ya bahut slow hoti hai.
