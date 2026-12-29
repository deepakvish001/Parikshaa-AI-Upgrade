Parcel ki jagah `1` se `m` ke liye chaar functions likho.

Har jagah array `slot` ka ek `int *` hai: khaali ho to `NULL`, warna parcel ke price wala block. **Jagah apne block ki maalik hai**: parcel jaaye to block theek ek baar wapas karo.

- `void put_parcel(int **slot, int s, int price)`: naya parcel jagah `s` par; purana ho to phenk do.
- `void remove_parcel(int **slot, int s)`: jagah `s` khaali ho jaati hai (ya rehti hai).
- `void move_parcel(int **slot, int a, int b)`: `a` ka parcel `b` par jaata hai aur `a` khaali. `b` wala purana phenk do. `a` khaali ho ya `a == b` ho to kuch nahi badalta.
- `void close_counter(int **slot, int m)`: har jagah khaali.

`take(bytes)` aur `give_back(p)` use karo (`malloc`, `free` jaise). Wo bache aur do baar wapas hue blocks ginte hain.
