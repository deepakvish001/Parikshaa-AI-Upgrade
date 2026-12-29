Class `Address` likho, constructor `Address(int area, int house)`, taaki same numbers wale do objects `HashMap` ki ek hi key banein. Area `9` ka house `5` aur area `5` ka house `9` **alag** darwaze hain.

Program waiting chitthiyon ka `HashMap<Address, Integer>` rakhta hai aur har request par naya `Address` banata hai:
- `1 area house`: ek aur chitthi; ab kitni wait kar rahi hain wo print.
- `2 area house`: wait karti ginti print, na ho to `0`.
- `3 area house`: postman saari le jaata hai; kitni li wo print, na ho to `0`.

Saari requests ke baad wo un darwazon ki ginti print karta hai jinpar abhi chitthiyan hain.
