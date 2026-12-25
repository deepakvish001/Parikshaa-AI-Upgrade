Ek factory me `n` stations aur `m` one-way belts hain. Part station `1` se andar aata hai aur station `n` se bahar jaata hai. Belts kabhi loop nahi banati.

Kuch stations **inspection** stations hain. `1` se `n` tak ka route **safe** hai agar wo kam se kam ek inspection station se guzarta hai; station `1` aur station `n` bhi gine jaate hain agar wo inspection stations hain. Do routes alag hain agar unke stations ki list alag ho.

**Safe routes ki ginti `1000000007` se modulo batao.**

Function `inspectedRoutes(n, belts, check)` likho (Python aur C me: `inspected_routes`). `check` `0` aur `1` ki string hai; character `i` (1 se ginte hue) `1` hai agar station `i` inspect karta hai.
