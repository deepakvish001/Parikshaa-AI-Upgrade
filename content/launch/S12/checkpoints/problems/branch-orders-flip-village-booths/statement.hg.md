**`n` gaon ke tree par requests ka jawab do: poori shakha ke booths palto, ya kisi shakha me open booths ke groups ki ginti batao.**

- Gaon `1` district town hai. Baaki har gaon `i` ek sadak se apne parent gaon `parent[i]` se juda hai.
- Gaon `v` ki **shakha** matlab `v` aur uske neeche ke saare gaon.
- Har gaon me ek polling booth hai, open ya shut.
- Do open booths ek hi **group** me hain agar unke gaon ke beech sirf open booth wale gaon se hokar sadak se ja sakte hain.

Tumhe `q` requests milti hain, isi kram me:

- `1 v`: `v` ki shakha ke har gaon me open booth shut ho jaata hai aur shut booth open.
- `2 v`: sirf `v` ki shakha aur uski sadkein dekho. **Batao usme open booths ke kitne groups hain.**

Function `boothGroups(n, parent, open, requests)` likho (Python aur C me: `booth_groups`) jo type `2` ki requests ka jawab de.
