Train delays (minutes) jama karne wali `LateBoard` likho: `void add(int d)`, `void setGrace(int g)` aur `Stream<Integer> report(int low)`. **grace** (maaf minutes) shuru mein `0`.

Report add order mein wo delays `d` deti hai jinke liye `d >= low + grace`. Banate waqt ye sirf plan hai:
- `low` report bante hi tay.
- Delays aur grace wo jo report **run** hote waqt hon.
- Report sirf ek baar run ho sakti hai.

Program har lautayi stream rakhta hai aur baad mein chalata hai. Chal chuki stream `IllegalStateException` throw karti hai, aur program `used` print karta hai.
