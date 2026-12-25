Post office counter teen services deta hai. Har ek ka ek fixed charge hai aur **har shuru hue 100 gram ke block** ka charge hai (101 gram matlab 2 blocks):

| Service | fixed | per block |
|---|---|---|
| `POSTCARD` | 6 | 0 |
| `LETTER` | 12 | 3 |
| `PARCEL` | 40 | 8 |

**Enum `Service` likho** jisme ye constants isi order mein hon. Har constant apne do numbers rakhta hai, aur method `int cost(int grams)` keemat rupayon mein lautata hai.

Enum ke aas paas ka program likha hua hai. Har item ke liye wo service ka naam aur wazan padhta hai, `Service.valueOf` se constant dhoondhta hai, aur keemat print karta hai. Jo naam constant nahi hai uske liye `unknown` print karta hai. Ant mein wo `Service.values()` par chalkar har naam ke saath us service se bheje items ki ginti print karta hai.
