**Ek class `ParcelFilter` likho jo courier depot ko dheemi file khole bina bata de ki parcel pakka usme hai hi nahi.**

Filter ko parcel numbers store nahi karne hain. Uske paas sirf `places` marks hain, number `0` se `places - 1` tak, shuru me sab off. Use `hashes` bhi milta hai, functions ki list. Har function parcel number leta hai aur ek place lautata hai; do functions same place bhi lauta sakte hain.

- `add(parcel)`: har function jo place de, wahan ka mark on karo. Jo mark on hai wo on hi rehta hai.
- `maybe(parcel)`: parcel ke places me se kam se kam ek off ho to `False` lautao (parcel pakka file me nahi hai), aur saare on hon to `True` (shayad file me hai).
- `marked()`: kitne marks on hain, ye lautao.
- `rebuild(parcels)`: saare marks off karo, phir is list ka har parcel add karo. List khaali bhi ho sakti hai.

Jab parcel file se nikalta hai, program filter ko nahi batata, isliye marks waise hi rehte hain. Beech beech me program `rebuild` call karta hai, un parcels ke saath jo ab bhi file me hain.

Program file tabhi kholta hai jab `maybe` `True` lautaye. Yaani filter ek bekaar read kara sakta hai, par jo parcel file me hai use kabhi chhupa nahi sakta.

**Java, C++ aur JavaScript me.**

- Java: `hashes` ek `List<Hash>` hai, aur `hash.placeOf(parcel)` se jagah milti hai.
- C++: `hashes` ek `vector<Hash>` hai. C++ aur JavaScript me har hash ek function hai: `hash(parcel)` se jagah milti hai.
- `rebuild` ko Java me `List<Integer>`, C++ me `vector<int>` aur JavaScript me array milta hai. `maybe` `true` ya `false` lautata hai.
