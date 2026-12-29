`m` alag letters non-empty **bundles** me baante jaate hain; har letter theek ek me, aur bundles ka order matter nahi karta. Phir **theek ek bundle express post ke liye chuna jaata hai**, baaki ordinary.

- `k` letters ka ordinary bundle `c[k]` tareekon se pack hota hai.
- `k` letters ka express bundle `e[k]` tareekon se seal hota hai.

Bundles alag hon, express bundle alag ho, ya koi bundle alag tareeke se pack ya seal ho, to results alag hain.

**1 se `n` tak har `m` ke liye `m` letters wale results gino**, modulo `998244353`.

Function `expressPost(n, c, e)` likho (Python aur C me: `express_post`) jo `n` gintiyan lautaye. `c` aur `e` me `n + 1` jagah hain, aur jagah 0 par 0 hai.
