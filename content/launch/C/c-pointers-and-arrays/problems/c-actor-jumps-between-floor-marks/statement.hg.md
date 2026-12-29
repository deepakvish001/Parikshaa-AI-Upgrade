`n` marks ki line par kood-ne wale actor ke **do functions likho**, marks 1 se `n`. Jump `d` aage jaata hai, ya `d` negative ho to peeche. **Jo jump line se bahar le jaaye wo ignore hota hai**, actor wahin rehta hai.

- `int *moveActor(int *at, int *first, int n, int d)`: `at` actor ke mark ko point karta hai aur `first` mark 1 ko. Call ke baad actor jis mark par hai uska pointer return karo.
- `int markNumber(const int *at, const int *first)`: `at` jis mark ko point karta hai uska number return karo.

Har mark par count hai ki actor wahan kitni baar bheja gaya. Actor mark 1 se shuru karta hai aur use `q` jumps milte hain. Aas paas ka program likha hua hai. Har call ke baad wo tumhare pointer se count mein 1 jodta hai aur mark number aur naya count print karta hai.
