**`Doctor` aur `Patient` classes likho**, taaki ek patient ka zyada se zyada ek doctor ho aur doctor ke paas limit se zyada patients kabhi na hon.

- `Doctor(name, limit)`:
  - `name()`, aur `patients()`, jo `Patient` objects ki list hai, usi kram mein jisme wo aaye.
  - `accept(patient)` ek word return karta hai. `same`: patient pehle se isi doctor ke paas hai. `full`: doctor ke paas `limit` patients hain. `ok`: patient ab is doctor ke paas hai, list mein aakhri, aur pehle wale doctor ke paas nahi raha.
  - `release(patient)` link khatam karta hai. True return karta hai, ya false jab patient is doctor ke paas nahi hai.
  - `handOver(other)` apne patients doctor `other` ko ek ek karke deta hai, pehle se aakhri tak, jab tak `other` full na ho. Kitne gaye, wo return karta hai. Jinhe jagah nahi milti wo apne kram mein rehte hain. Khud ko dene par `0` aata hai.
- `Patient(name)`:
  - `name()`, aur `doctor()`, yaani `Doctor` object ya null.
  - `moveTo(doctor)` wahi karta hai jo `doctor.accept(patient)` karta hai, aur wahi words return karta hai.
  - `leave()` link khatam karta hai. True return karta hai, ya false jab koi doctor nahi hai.

`same` ko `full` se pehle dekhte hain. `same` aur `full` mein **kuch nahi badalta**: patient apne abhi ke doctor ke paas, list mein usi jagah rehta hai.

Python mein methods ke naam `hand_over` aur `move_to` hain. Null Python mein `None` aur C++ mein `nullptr` hai.
