Post office har darwaze ke liye intezaar karti chitthiyan ginta hai. Darwaze ka naam do numbers se banta hai: `area` aur `house`. Area `9` ka house `5` aur area `5` ka house `9` **alag** darwaze hain.

**Class `Address` likho** jisme constructor `Address(int area, int house)` ho, taaki same numbers wale do objects `HashMap` mein ek hi key ki tarah kaam karein.

Class ke aas paas ka program likha hua hai. Wo `HashMap<Address, Integer>` rakhta hai aur har request ke liye naya `Address` banata hai:

- `1 area house`: us darwaze ki ek aur chitthi aati hai. Wo ab wahan padi chitthiyon ki ginti print karta hai.
- `2 area house`: wo wahan padi ginti print karta hai, koi na ho to `0`.
- `3 area house`: postman us darwaze ki saari chitthiyan le jaata hai. Wo print karta hai ki kitni le gaya, koi na thi to `0`.

Saari requests ke baad wo un darwazon ki ginti print karta hai jinki chitthiyan abhi padi hain.
