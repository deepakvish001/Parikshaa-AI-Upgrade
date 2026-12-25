Film set par floor par `n` marks ek line mein hain, number 1 se `n`. Har mark par ek count hai ki actor ko wahan kitni baar bheja gaya, jo diye hue value se shuru hota hai. Actor mark 1 se shuru karta hai. Phir director `q` jumps bolta hai: `d` marks aage, ya `d` negative ho to peeche. **Jo jump line se bahar le jaaye wo ignore hota hai**, actor wahin rehta hai.

Do functions likho:

- `int *moveActor(int *at, int *first, int n, int d)`: `at` actor ke mark ko point karta hai aur `first` mark 1 ko. Call ke baad actor jis mark par hai uska pointer return karo.
- `int markNumber(const int *at, const int *first)`: `at` jis mark ko point karta hai uska number return karo.

Inke aas paas ka program likha hua hai. Har call ke baad wo tumhare pointer se count mein 1 jodta hai aur mark number aur naya count print karta hai.
