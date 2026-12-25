Diwali par ek halwai teen mithaiyon ka combo box bechta hai: ek tray `A` se, ek tray `B` se aur ek tray `C` se. Har tray me `n` mithaiyan hain. Har mithai ka ek **flavour number** hai, aur us number ka bit `k` 1 hai jab mithai me flavour `k` hai.

Pehli do mithaiyon ke flavour mil jaate hain, to dono milkar `a | b` dete hain. Teesri mithai chashni ka test hai: sirf wahi flavour bachte hain jo us me bhi hain. Isliye ek box ka score `(a | b) & c` hai.

**Saare `n × n × n` possible boxes ka score jodo aur total modulo `1000000007` batao.** Same flavour number wali do mithaiyan phir bhi alag mithaiyan hain.

Function `flavourTotal(n, a, b, c)` likho (Python aur C me: `flavour_total`) jo ye remainder lautaye.
