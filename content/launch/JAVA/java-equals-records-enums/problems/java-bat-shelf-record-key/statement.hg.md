Record `BatKey(String brand, int size)` aur class `Shelf` likho, jo `HashMap<BatKey, Integer>` se har kisam ke bats gine. Kisam **brand aur size dono** se pehchani jaati hai.

- `int add(BatKey key, int qty)`: shelf par `qty` bats rakho aur us kisam ki nayi ginti lautaao.
- `boolean sell(BatKey key)`: ek bat hatao aur `true` do. Na ho to kuch mat badlo, `false`.
- `int count(BatKey key)`: us kisam ki ginti (na ho to `0`).
- `int kinds()`: abhi kitni kisamon mein **kam se kam ek** bat hai.

Program likha hua hai. Wo har request ke liye naya `BatKey` object banata hai.
