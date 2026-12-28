Language model likhte waqt har padhe hue token ke notes rakhta hai, taaki use dobara na padhna pade. Notes ke is store ko **KV cache** kehte hain. Yahan hum sirf hisaab karte hain; koi model nahi chalta.

Ek token ke liye **har layer** aur **har key-value head** do rows rakhta hai, ek *key* aur ek *value*. Har row mein `head_size` numbers hain, aur har number `bits` bits leta hai:

$$\text{bits per token} = 2 \cdot \text{layers} \cdot \text{kv\_heads} \cdot \text{head\_size} \cdot \text{bits}$$

Ek batch mein kai requests hoti hain. Simple server **har** request ko batch ki **sabse lambi** request jitni lambi shelf deta hai, isliye chhoti requests khaali jagah chhodti hain.

Yahan 8 bits ka 1 byte hai aur 1 MB matlab $2^{20} = 1048576$ bytes.

**`shelf_size(layers, kv_heads, head_size, bits, lengths, room)` likho.** `lengths` 1-D integer array hai jisme har request ke tokens ki ginti hai. Teen cheezein return karo:

1. `reserved`: poori shelf ke MB, khaali jagah ke saath;
2. `used`: wo MB jinme sach mein notes hain;
3. `longest`: tokens ki sabse badi poori ginti jisse utni hi requests, **har ek** itne tokens wali, `room` MB mein aa jaayein. Theek poora bhar jaana bhi chalta hai. Ye 0 ho sakta hai.

Pehle do ko tumhe round nahi karna hai. Function ke aas paas ka program cases padhta hai aur result print karta hai.
