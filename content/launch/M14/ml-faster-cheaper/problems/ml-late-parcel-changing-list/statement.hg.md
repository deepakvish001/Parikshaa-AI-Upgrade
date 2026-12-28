Ek parcel company guess karti hai ki trip kitne ghante late hogi. Din bhar poori hui trips aati hain, customers apna data hatwate hain, galat ghante theek kiye jaate hain, aur is sab ke beech app guess maangta hai. Har event ke baad model **bilkul** wahi hona chahiye jo abhi list mein maujood trips se seekha jaata.

Trip ek row $x$ hai jismein `d` numbers hain, aur uske ghante $y$. Abhi list mein jo trips hain aur ek fixed penalty $\lambda > 0$ ke saath

$$A = \lambda I + \sum_i x_i x_i^\top, \quad b = \sum_i y_i x_i, \quad w = A^{-1} b$$

Koi constant term nahi hai. Nayi trip $x$ ke liye app ko **guess** $w \cdot x$ chahiye aur **strangeness** $x^\top A^{-1} x$, jo tab badi hoti hai jab model ne waisa kam dekha ho.

**Class `LiveModel` likho** in methods ke saath:

- `LiveModel(d, lam)`: khaali list. Tab har guess 0 hai.
- `add(x, y)`: ek trip list mein aati hai. Trips ko jodne ke kram mein number 1, 2, 3, … milte hain; koi number dobara use nahi hota.
- `remove(k)`: trip number `k` list se nikal jaati hai. Us waqt wo list mein hoti hai.
- `fix(k, y)`: trip number `k` ke ghante `y` ho jaate hain; uski row wahi rehti hai. Us waqt wo list mein hoti hai.
- `ask(x)`: guess aur strangeness return karo. List nahi badalti.

`x` shape `(d,)` ka float array hai. `d = 150` ke saath 2400 events ho sakte hain, ya `d = 900` ke saath 420. Har sawaal par $w$ dobara solve karna bahut dheema hai.

Class ke aas paas ka program events padhta hai, methods call karta hai aur jawab print karta hai.
