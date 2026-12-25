Dukaan ke counter par `m` jagah hain, `1` se `m` tak. Har jagah array `slot` ka ek `int *` hai: khaali ho to `NULL`, warna wo ek block ko point karta hai jisme wahan ke parcel ka price hai. **Jagah apne block ki maalik hai**: parcel jaaye to block theek ek baar wapas ho.

**Ye chaar functions likho.**

- `void put_parcel(int **slot, int s, int price)`: naya parcel jagah `s` par aata hai. Wahan pehle se parcel ho to use phenk dete hain.
- `void remove_parcel(int **slot, int s)`: jagah `s` khaali ho jaati hai. Khaali jagah khaali rehti hai.
- `void move_parcel(int **slot, int a, int b)`: `a` ka parcel `b` par jaata hai, aur `a` khaali ho jaata hai. `b` par pehle se parcel ho to use phenk dete hain. `a` khaali ho ya `a == b` ho to kuch nahi badalta.
- `void close_counter(int **slot, int m)`: har jagah khaali ho jaati hai.

`take(bytes)` aur `give_back(p)` use karo, jo `malloc` aur `free` jaise chalte hain. Wo bache hue blocks aur do baar wapas hue blocks ginte hain.
