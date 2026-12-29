Class template `Keeper<T, Compare>` likho, jo sirf **ab tak ka best item** yaad rakhe. `Compare` na diya ho to `std::less<T>`.

- `Keeper(Compare c = Compare())`: comparator `c` rakho aur khaali shuru karo.
- `void add(const T& x)`: pehla item best banta hai. Baad wala tabhi best badalta hai jab `c(x, best)` true ho.
- `const T& best() const`: best item (khaali keeper par call nahi hota).
- `int changes() const`: best kitni baar set ya replace hua.

Program alag types ke keepers banata hai, kuch apne comparator ke saath, aur ek ko copy bhi karta hai.
