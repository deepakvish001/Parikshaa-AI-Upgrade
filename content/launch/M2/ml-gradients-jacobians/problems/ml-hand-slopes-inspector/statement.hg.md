Meena ne ek loss ka gradient haath se nikaala: point $x$ ke $d$ numbers mein se har ek ka ek slope. Training se pehle use ek program chahiye jo har slope jaanche aur galat walon ka naam bataye.

Program loss ko sirf **call** kar sakta hai. Coordinate $j$ ke liye $e_j$ wo vector hai jisme jagah $j$ par 1 hai aur baaki 0. Naapa hua slope hai

$$m_j = \frac{\text{loss}(x + h\, e_j) - \text{loss}(x - h\, e_j)}{2h}$$

$g_j$ Meena ka slope hai. **Relative error** hai

$$r_j = \frac{|g_j - m_j|}{\max(|g_j|,\ |m_j|,\ 0.001)}$$

Coordinate tab galat hai jab $r_j$ `tol` se **zyada** ho.

**`inspect_slopes(loss, x, claimed, h, tol)` likho.** `loss` ek function hai jo `(d,)` shape ka array leta hai aur ek number deta hai. `x` aur `claimed` ka shape `(d,)` hai. `x` mein poore numbers integer array ki tarah bhi aa sakte hain. $d$ relative errors aur galat coordinates ki list return karo, 0 se gine hue, badhte kram mein. Function khatam hone par `x` waisa hi hona chahiye jaisa tha.

Function ke aas paas ka program loss ko ek table $A$ ($n$ rows), targets $y$ aur ek number `lam` se banata hai:

$$\text{loss}(x) = \frac{1}{n}\sum_{i=1}^{n} (A_i \cdot x - y_i)^2 + \text{lam} \cdot \sum_{j} x_j^4$$
