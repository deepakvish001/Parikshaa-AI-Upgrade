Gino ki ek recorded program (**tape**) ke forward aur backward chalte waqt memory mein kitne numbers hote hain.

Har line ek nayi sheet banati hai. `leaf` seekhta hai; `data` nahi. Op ki sheet **seekhti** hai agar kam se kam ek input seekhta hai. Op ko **push** sirf tab milta hai jab uski sheet seekhti hai aur aakhri sheet us par depend karti hai. Push ko kya chahiye:

| op | result | push ko chahiye |
|---|---|---|
| `add a b` | broadcast shape | kuch nahi |
| `mul a b` | broadcast shape | `a` seekhta ho to `b` ki value, `b` seekhta ho to `a` ki value |
| `matmul a b` | (r, k) aur (k, c) se (r, c) | `mul` jaisa hi |
| `square a` | same shape | `a` ki value |
| `tanh a`, `exp a` | same shape | apna result |
| `sum a` | ek number | kuch nahi |

**Memory ke rules.**

- Saari `leaf` aur `data` sheets shuru se memory mein hain aur kabhi nahi jaatin.
- **Forward**, line by line: result tab judta hai jab inputs abhi maujood hain. Line ke baad har wo op result nikal jaata hai jise na koi baad ki line use karti hai, na kisi push ko chahiye.
- **Turn:** aakhri sheet seekhti ho to uska slope judta hai, sheet jitna bada.
- **Backward:** pushes aakhri line se pehli ki taraf chalte hain. Seekhne wale inputs ke slopes judte hain, agar pehle se na hon. Push ke baad op ka apna slope nikalta hai, aur har wo op result bhi jise ab kisi push ko nahi chahiye. Leaf slopes rehte hain.

Sheet memory mein ek hi baar hoti hai, chahe kitne bhi pushes ko chahiye. **`memory_bill(tape)` likho.** Har entry `(op, inputs, shape)` hai: pehle wali line numbers ka tuple, aur shape, sirf `leaf` aur `data` ke liye (warna `None`). Teen cheezein return karo: un lines ki badhti list jinke op results turn ke waqt, pehla slope judne se pehle, memory mein hain; un results mein kitne numbers hain; aur ek waqt mein memory mein sabse zyada kitne numbers the.
