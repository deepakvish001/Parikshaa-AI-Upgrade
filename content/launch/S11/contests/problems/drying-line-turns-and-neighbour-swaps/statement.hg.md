Kumhaaron ka ek gaon apne matke ek bahut lambi line par sukhata hai, jisme jagah `1` se `n` tak hain. Shuru me matka number `i` jagah `i` par hai. Kumhaar sirf line ke hisson ko idhar-udhar karte hain. Teen tarah ke `q` actions hain, har ek me do jagah `l` aur `r`:

- `1 l r`: hissa **palto**. Jagah `l..r` ke matke ab ulte kram me khade hain.
- `2 l r`: hisse me **padosi badlo**. Jagah `l` aur `l + 1` ke matke aapas me jagah badalte hain, waise hi `l + 2` aur `l + 3` wale, aur aise `r` tak. Hisse me jagahon ki ginti even hai.
- `3 l r`: **dhoop gino**. Abhi sirf jagah `l, l + 2, l + 4, ...` par `r` tak dhoop aati hai. Wahan khade matkon ke numbers ka sum batao.

**Har type 3 action ka jawab do.**

Function `sunnySums(n, actions)` likho (Python aur C me: `sunny_sums`) jo ye sums kram se lautaye.
