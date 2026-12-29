Class `Board<T extends Comparable<? super T>>` likho, jo `k` best entries rakhe. `compareTo` se bada behtar; barabar mein pehle aaya aage.

- `Board(int k)`: `k` jagah wala khaali board.
- `boolean add(T x)`: `x` apni jagah par rakho. `k` se zyada ho jayein to aakhri bahar. Iske baad `x` board par ho to `true`.
- `void addAll(Collection<? extends T> more)`: ek-ek karke order mein jodo.
- `void copyTo(Collection<? super T> out)`: entries `out` mein, best pehle.
- `T takeBest()`: best entry hata kar lautaao, khaali ho to `null`.
- `int size()`: entries ki ginti.

Program `Produce implements Comparable<Produce>` (sirf weight se) aur uske subclasses `Pumpkin` aur `Melon` use karta hai, ek pumpkin-only board aur ek open board par.
