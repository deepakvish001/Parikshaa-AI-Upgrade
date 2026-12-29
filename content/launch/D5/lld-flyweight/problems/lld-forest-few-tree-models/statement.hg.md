**`ModelStore` aur `Forest` classes likho** ek game ke liye jo kuch bhaari models se bahut saare trees draw karta hai, aur model tabhi load karta hai jab uska koi tree sach mein draw ho.

Do interfaces diye hue hain. `TreeModel` mein `draw(x, y, height)` hai, jo ek text deta hai. `Loader` mein `load(species, colour)` hai, jo naya `TreeModel` deta hai; ye slow hai, aur loader har call likh leta hai.

- `ModelStore(loader)`: `get(species, colour)` is jodi ka ek hi model deta hai, aur pehli baar maange jaane par use load karta hai. `made()` batata hai usne kitne models load kiye.
- `Forest(store)` khaali shuru hota hai. Kai forests ek store share kar sakte hain.
  - `plant(x, y, species, colour, height)` false deta hai jab is forest ki is jagah par tree khada hai, warna tree lagata hai aur true deta hai. **Plant karne se kuch load nahi hota.**
  - `cut(x, y)` is jagah ka tree hatata hai aur true deta hai, ya false jab wahan koi nahi hai.
  - `grow(by)` is forest mein abhi khade har tree ko `by` se ooncha karta hai. Baad mein lage trees par asar nahi hota.
  - `draw(x1, y1, x2, y2)` har wo tree draw karta hai jiska `x1 ≤ x ≤ x2` aur `y1 ≤ y ≤ y2` hai, plant hone ke kram mein, aur texts ki list deta hai. Sirf in trees ke models chahiye.
  - `drawn()` batata hai is forest ne apni saari `draw` calls mein kul kitne trees draw kiye. Do baar draw hua tree do baar gina jaata hai.

Cut ke baad phir se laga tree kram mein sabse naya hota hai. Program ke models sab ek jaise nahi hain, isliye text model se hi lo.
