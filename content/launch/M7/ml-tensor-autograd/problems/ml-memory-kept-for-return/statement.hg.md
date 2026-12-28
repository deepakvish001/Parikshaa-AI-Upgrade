Training ko jawab dene se kahin zyada memory chahiye, kyunki wapsi ko jaate waqt ke numbers chahiye. Ek recorded program, yaani **tape**, ka bill nikaalo: memory mein kitne numbers hain.

Tape ki har line ek nayi sheet banati hai. `leaf` seekhta hai; `data` nahi. Op ki sheet **seekhti** hai agar jin sheets se wo bani unmein kam se kam ek seekhti ho. Op ko **push** tabhi milta hai jab uski sheet seekhti ho aur aakhri sheet usse bani ho, seedhe ya doosri sheets se hokar. Push ko kya chahiye:

| op | result | push ko chahiye |
|---|---|---|
| `add a b` | broadcast shape | kuch nahi |
| `mul a b` | broadcast shape | `b` ki value agar `a` seekhta hai, `a` ki value agar `b` seekhta hai |
| `matmul a b` | (r, c), (r, k) aur (k, c) se | `mul` jaisa hi |
| `square a` | wahi shape | `a` ki value |
| `tanh a`, `exp a` | wahi shape | apna result |
| `sum a` | ek number | kuch nahi |

**Memory ke niyam.**

- Saari `leaf` aur `data` sheets shuru se memory mein hain aur kabhi nahi jaatin.
- **Jaana**, line dar line: result tab judta hai jab uske inputs abhi wahin hain. Line ke baad har wo op result hat jaata hai jise na koi aage ki line leti hai aur na kisi push ko chahiye.
- **Mod (turn, jahan se wapsi shuru hoti hai):** agar aakhri sheet seekhti hai to uska slope judta hai, sheet jitna bada.
- **Wapsi:** push aakhri line se pehli tak chalte hain. Jo inputs seekhte hain unke slopes judte hain, agar pehle se wahan na hon. Push ke baad op ka apna slope hat jaata hai, aur har wo op result bhi jo baad ke kisi push ko nahi chahiye. Leaf ke slopes rehte hain.

Ek sheet memory mein ek hi baar hai, chahe kitne bhi push ko chahiye ho. **`memory_bill(tape)` likho.** Har entry `(op, inputs, shape)` hai: pehle ki lines ke number ka tuple, aur shape, jo sirf `leaf` aur `data` ke liye diya hai (warna `None`). Teen cheezein return karo: un lines ki badhti list jinke op results mod par memory mein hain, pehla slope judne se pehle; un results mein kitne numbers hain; aur kisi ek pal mein memory mein sabse zyada kitne numbers the.
