**`SchoolMorning` class likho**, taaki ek hi call gate khole, kamron ki light jalaye aur ghanti bajaye.

Teen classes tumhare hisse ke upar di hui hain. Har school ke apne teen objects hain:

- `Gates`: `isOpen()` batata hai ki gate khule hain ya nahi, `open()` unhe kholta hai.
- `Lights`: `isOn(room)` batata hai ki kamre ki light jal rahi hai ya nahi, `on(room)` use jalata hai.
- `Bell`: `ring(times)` ghanti bajata hai.

Tumhe likhna hai:

- `SchoolMorning(gates, lights, bell, rooms)`: inhi teen objects ke saath kaam karta hai. Kamre `1` se `rooms` tak hain.
- `start()` subah ka kaam is kram mein karta hai:
  1. Gate kholta hai, sirf tab jab wo khule na hon.
  2. Har andhere kamre ki light jalata hai, kamra `1` se upar ki taraf.
  3. Ek call `ring(3)` se ghanti `3` baar bajata hai. Ye har start par hota hai.

  Ye return karta hai ki usne kitni lights jalayi.

Guard aur teachers bhi gate aur lights ko haath se chalate hain, tumhari class ke bina. Isliye har `start()` par objects se poocho ki abhi kya haal hai.

Diye hue objects har `open`, `on` aur `ring` ko likh lete hain, isliye faaltu call dikh jaati hai. Ek saath kai school ho sakte hain.

Python mein methods `is_open` aur `is_on` hain.
