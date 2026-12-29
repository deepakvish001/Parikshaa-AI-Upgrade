Class `Book` private fields ke saath likho, library card ke liye jo title, owned copies aur shelf par copies jaanta hai.

- `Book(String title, int copies)`: saari copies shelf par shuru.
- `void lend()`: ek copy shelf se jaati hai. Na ho to kuch nahi.
- `void takeBack()`: ek copy wapas. Saari pehle se hon to kuch nahi.
- `public String toString()`: `title: f of c free`, jahan `f` shelf par aur `c` owned copies. `f` `0` ho to `title: all c out`.

`main` likha hua hai. Wo card `System.out.println(book)` se print karta hai.
