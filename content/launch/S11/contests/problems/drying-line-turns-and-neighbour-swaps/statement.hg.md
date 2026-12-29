Ek line par jagah `1` se `n` tak hain; shuru me matka number `i` jagah `i` par hai. `q` actions hain, har ek me do jagah `l` aur `r`. **Har type 3 action ka jawab do.**

- `1 l r`: hissa **palto**: jagah `l..r` ke matke ab ulte kram me khade hain.
- `2 l r`: **padosi badlo**: jagah `l` aur `l + 1` ke matke aapas me jagah badalte hain, waise hi `l + 2` aur `l + 3` wale, aur aise `r` tak. Hisse me jagahon ki ginti even hai.
- `3 l r`: **dhoop gino**: abhi sirf jagah `l, l + 2, l + 4, ...` par `r` tak dhoop aati hai. Wahan khade matkon ke numbers ka sum batao.

Function `sunnySums(n, actions)` likho (Python aur C me: `sunny_sums`) jo ye sums kram se lautaye.
