Class `Desk` likho jo book copies udhaar de. Free copy na ho to pupil us title ki line mein wait karta hai. Har pupil ke **3 places** hain: har udhaar copy aur har wait ek leta hai.

- `String copy(String title)`: nayi copy aati hai. Koi wait kare to line mein pehle ko milti hai: uska naam lautaao. Warna free rahti hai: `shelf`.
- `String borrow(String member, String title)`: member ke paas title ho, wait kar raha ho, ya free place na ho to `no`. Warna `got` (free copy do) ya `wait` (line ke ant mein).
- `String giveBack(String member, String title)`: title member ke paas na ho to `no`. Warna copy `copy` ki tarah aage jaati hai.
- `boolean cancel(String member, String title)`: member ko line se nikaalo; wait na kar raha ho to `false`.
- `List<String> books(String member)`: paas wale titles, alphabetical. List baad mein na badle.
- `int waiting(String title)`: line ki length.
- `String first(String title)`: line mein pehla naam, ya `-`.
