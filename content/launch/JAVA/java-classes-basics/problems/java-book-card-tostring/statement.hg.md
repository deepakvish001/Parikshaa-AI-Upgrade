Ek library do books ke liye chhota card rakhti hai. Card ko title pata hai, library ke paas kitni copies hain aur abhi shelf par kitni hain.

**Class `Book` likho**, private fields ke saath, aur ye members:

- `Book(String title, int copies)`: shuru mein saari copies shelf par.
- `void lend()`: ek copy shelf se jaati hai. Agar koi nahi hai to kuch nahi badalta.
- `void takeBack()`: ek copy wapas aati hai. Agar saari pehle se wahin hain to kuch nahi badalta.
- `public String toString()`: card ka text.

Text hai `title: f of c free`, jahan `f` shelf wali ginti hai aur `c` total copies. Jab `f` `0` ho, text hai `title: all c out`.

`main` likha hua hai. Wo card ko seedha `System.out.println(book)` se print karta hai.
