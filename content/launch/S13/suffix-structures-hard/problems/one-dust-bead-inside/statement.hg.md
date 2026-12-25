Ek machine ek lambe strand par beads piroti hai. Lowercase letters ki string `s` saare beads ke types left se right batati hai. Machine ko kuch chhote designs ki copies pironi hain, par kabhi-kabhi kisi copy me dust ka ek bead ghus jaata hai.

Design ek string `p` hai. `p` ki **dusty copy** strand me `|p| + 1` lagataar beads ki wo jagah hai jisme se tum **ek aisa bead jo pehla ya aakhri nahi hai** nikaal sako, aur bache hue beads, usi kram me, theek `p` hon. Dust bead kisi bhi type ka ho sakta hai, design me use hue type ka bhi.

Tumhe `q` designs milte hain. **Har design ke liye uski dusty copies ki jagah gino.** Jagah apne pehle bead se pehchani jaati hai. Ek jagah ek hi baar gini jaati hai, chahe usme se alag-alag beads nikaale ja sakein. Jagah overlap kar sakti hain.

Function `dustPlaces(s, designs)` likho (Python aur C me: `dust_places`) jo designs ke kram me gintiyan lautaye.
