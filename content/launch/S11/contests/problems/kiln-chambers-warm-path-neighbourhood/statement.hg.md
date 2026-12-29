`n` kamre, `1` se `n` tak number kiye hue, `n - 1` naaliyon se ek tree banate hain: kamra `i ≥ 2` kamre `p_i` se juda hai, jahan `p_i < i`. Shuru me har kamre ki garmi `0` hai. `q` operations kram se aate hain:

- `1 u v x`: `u` se `v` tak ke raaste ka har kamra, dono sire samet, `x` garmi paata hai.
- `2 w`: kamra `w` kya **mehsoos** karta hai wo batao: `w` ki garmi aur `w` se seedhe jude har kamre ki garmi ka total.

**Type 2 ke har operation ka jawab do.**

Function `feltHeat(n, parent, ops)` likho (Python aur C me: `felt_heat`) jo jawab lautaye.
