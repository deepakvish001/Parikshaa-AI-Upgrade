Padded batch ke **KV cache** (har padhe token ke notes ka store) ka size nikaalo. Koi model nahi chalta.

Ek token ke liye **har layer** aur **har key-value head** do rows rakhta hai, ek *key* aur ek *value*. Har row me `head_size` numbers hain, aur har number `bits` bits leta hai:

$$\text{bits per token} = 2 \cdot \text{layers} \cdot \text{kv\_heads} \cdot \text{head\_size} \cdot \text{bits}$$

Batch me kai requests hain. Simple server **har** request ko batch ki **sabse lambi** request jitni shelf deta hai, to chhoti requests khaali jagah chhodti hain.

8 bits 1 byte hai aur 1 MB $2^{20} = 1048576$ bytes.

**`shelf_size(layers, kv_heads, head_size, bits, lengths, room)` likho.** `lengths` 1-D integer array hai jisme har request ke tokens ki ginti hai. Teen cheezein return karo:

1. `reserved`: poori shelf ke MB, khaali jagah samet;
2. `used`: jitne MB me sach me notes hain;
3. `longest`: tokens ki sabse badi whole ginti jisme utni hi requests, **har ek** utne tokens wali, `room` MB me aa jaayein. Bilkul bhara bhi fit hai. Ye 0 ho sakta hai.

Pehle do ko tum round nahi karte. Function ke aas paas ka program cases padhta hai aur result print karta hai.
