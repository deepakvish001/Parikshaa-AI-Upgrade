**Un alag maalaon ko gino jinka luck even hai** (0 even hai), modulo `1000000007`.

- Maala `n` masalon ki ek ring hai, aur `k` kinds hain jinke naam pehle `k` chhote letters hain.
- Jo do rings ghumane par barabar ho jaati hain wo **ek hi maala** hain. Ring palti nahi ja sakti: padhne ki disha hamesha clockwise hai.
- In letters ke `p` alag words hain, jinhe **charms** kehte hain.
- Ring ki ek jagah charm ko **carry** karti hai agar us jagah se clockwise padhne par pehle letters wahi charm hon. Charm ring se lamba ho to aage padhte raho aur wahi masale dobara aate hain.
- Maala ka **luck** un pairs (jagah, charm) ki ginti hai jinme jagah us charm ko carry karti hai. Ek jagah kai charms carry kar sakti hai, aur har pair ginta hai.

Function `evenGarlands(n, k, charms)` likho (Python aur C me: `even_garlands`) jo ye number lautaye.
