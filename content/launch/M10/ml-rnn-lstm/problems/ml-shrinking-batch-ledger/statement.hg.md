Railway ke paas hazaaron announcements hain, zyada tar chhote aur kuch bahut lambe. Sabko sabse lambe tak pad karna kaam barbaad karta hai. Iski jagah har step par network sirf un announcements ko chhoota hai jinme abhi word bacha hai.

Words ek array `tokens` mein aate hain, shape `(S, D)`: row 0 ke saare words, phir row 1 ke saare words, aise hi aage. Row `i` mein `lengths[i]` words hain, 0 bhi ho sakte hain. Ye karo:

1. **Order.** Rows ko length se sort karo, sabse lambi pehle. Barabar length wali rows apna original kram rakhti hain.
2. **Sizes.** Step $s$ (0 se) mein utni live rows hain jitni rows ki length $s$ se zyada hai. Steps tab tak chalte hain jab tak koi row live hai.
3. **Pack.** Words ko istemaal ke kram mein likho: step dar step, aur step ke andar rows ke sorted kram mein. Har entry `tokens` mein us word ki jagah hai.
4. **Run.** Har row zeros ki state se shuru hoti hai aur apne words kram se padhti hai: $h = \tanh(x W + h_{prev} U + b)$.
5. **Saved.** Padded run `N` guna sabse lambi length jitne row-steps karta hai. Gino ki packed run unmein se kitne nahi karta.

**`shrinking_run(tokens, lengths, W, U, b)` likho.** `W` `(D, H)` hai, `U` `(H, H)`, `b` `(H,)`. Return karo `order` (`N` row numbers), `sizes`, `pack` (`S` jagahen), `saved` (ek integer) aur `(N, H)` shape ka `last`: har row ki final state, **rows ke original kram mein**. Khaali row zeros par khatam hoti hai. Inputs ko mat badalna. Tests mein aise batches hain jahan padded table bahut badi ya bahut dheemi hai.
