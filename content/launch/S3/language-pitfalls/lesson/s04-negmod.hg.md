C++ aur Java dono me `a % m` **`a` ka sign** rakhta hai. To `-15 % 7` -1 hai, 6 nahi. Yahan 2 bhashayein sehmat hain, par maths kehta hai ki -15 ko 7 se bhaag dene par remainder 6 hai, kyunki -15 = 7 · (-3) + 6. Negative results array indexes, hash buckets aur "modulo 10^9 + 7" wale jawab tod dete hain.

Fix: `((a % m) + m) % m`. 1st `%` `a` ko -(m - 1) se m - 1 ki range me laata hai. `m` jodne se ye 1 se 2m - 1 ho jaata hai. Aakhri `%` ise 0 se m - 1 me laata hai. Positive `a` ke liye ye kuch nahi badalta.

Java me `Math.floorMod(a, m)` bhi hai, jo positive `m` ke liye wahi result deta hai. Ye `int` aur `long` dono ke liye chalta hai.

> **Note:** Jab `a` bada ho sakta hai to `long long` ya `long` use karo. Aur beech ke step par dhyaan do: `(a % m) + m` 2m se neeche hai, to lagbhag 4.6 · 10^18 tak ke `m` ke liye ye 64 bits me fit hota hai.
