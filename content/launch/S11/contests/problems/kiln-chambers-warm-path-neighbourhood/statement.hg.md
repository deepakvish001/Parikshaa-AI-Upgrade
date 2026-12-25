Eent ki bhatti me `n` kamre hain, `1` se `n` tak number kiye hue. Wo `n - 1` naaliyon se aise jude hain ki kamre ek tree banate hain: kamra `i ≥ 2` kamre `p_i` se juda hai, jahan `p_i < i`. Shuru me har kamre ki garmi `0` hai.

Tumhe `q` operations kram se milte hain:

- `1 u v x`: garam hawa kamre `u` se kamre `v` tak jaati hai. Raaste ka har kamra, dono sire samet, `x` garmi paata hai.
- `2 w`: kamre `w` me rakhi eent `w` ki garmi aur `w` se seedhe jude har kamre ki garmi **mehsoos** karti hai. Wo total batao.

**Type 2 ke har operation ka jawab do.**

Function `feltHeat(n, parent, ops)` likho (Python aur C me: `felt_heat`) jo jawab lautaye.
