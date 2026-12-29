Class `Khata` likho: udhaar book jo jaanti ho ki kaun customer sabse der se **shaant** hai. Udhaar lene ya balance poochne se customer *touched* hota hai.

- `void add(String name, int amount)`: balance mein jodo (naya naam 0 se); touch karta hai.
- `long ask(String name)`: balance, aur touch. Anjaan naam: `-1`, kuch add nahi.
- `boolean has(String name)`: naam book mein hai ya nahi; kuch touch nahi.
- `List<String> quiet(int k)`: sabse der se untouched `k` names, sabse shaant pehle, `name:balance` (kam hon to sab); kuch touch nahi.
- `String close()`: sabse shaant naam hata kar `name:balance` do, khaali ho to `-`.
