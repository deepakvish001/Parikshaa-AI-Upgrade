**Station `1` se station `n` tak ke safe routes ki ginti `1000000007` se modulo batao.**

- Factory me `n` stations aur `m` one-way belts hain. Belts kabhi loop nahi banati.
- Kuch stations **inspection** stations hain.
- Route **safe** hai agar wo kam se kam ek inspection station se guzarta hai. Station `1` aur `n` bhi gine jaate hain agar wo inspection stations hain.
- Do routes alag hain agar unke stations ki list alag ho.

`inspectedRoutes(n, belts, check)` likho (Python aur C me: `inspected_routes`). `check` `0` aur `1` ki string hai; character `i` (1 se ginte hue) `1` hai agar station `i` inspect karta hai.
