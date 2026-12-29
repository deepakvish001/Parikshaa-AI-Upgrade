Kaunsa ek item becha jaaye ki trays ki ginti zyada se zyada ho sake, wo batao.

- `n` items row me hain, daam `price[1..n]`. **Theek ek** bikta hai; baaki khaali jagah bharte hain aur order rakhte hain.
- Phir `n - 1` items ki row **trays** me kat-ti hai: padosi items ke blocks, har item theek ek tray me.
- Har tray alag se sort hoti hai, sasta pehle. Items trays ke beech nahi jaate.
- Iske baad **poori row order me honi chahiye**: koi item apne daayein wale se mehnga na ho.

Agar kai items se same ginti milti hai to sabse baayein wala lo.

Function `bestSale(n, price)` likho (Python aur C me: `best_sale`). **Trays ki ginti aur beche jaane wale item ki position (1 se, asli row me) return karo.**
