Kai states 2 numbers hoti hain: ek cell (row, col), ek point (x, y), ya (x, y) par khada robot jo 4 me se 1 direction me dekh raha hai. Hash set ko 1 key chahiye. Use ek key dene ke 3 achhe tareeke hain.

**1. Pair ko 64 bits me pack karo.** Agar `0 ≤ y < M`, to `x * M + y` alag pairs ke liye alag hai, kyunki y remainder hai aur x quotient. Ise `long long` ya `long` me nikalo: `(long long)x * M` likho, `int` me `x * M` kabhi nahi. Negative coordinates ke liye pehle khiskao: `OFF = 10^9` aur `M = 2·10^9 + 1` ke saath `(x + OFF) * M + (y + OFF)`. Tab sabse badi key lagbhag 4·10^18 hai, `long long` ki lagbhag 9.2·10^18 wali seema se neeche.

**2. C++ `set<pair<int,int>>`.** Ise hash nahi chahiye, ye pairs ko sorted rakhta hai, aur har kadam O(log n) leta hai. `unordered_set<pair<int,int>>` tab tak compile nahi hota jab tak tum apna hash na likho, isliye packed key aasaan hai.

**3. Java `record Point(int x, int y)`.** Record ko `equals` aur `hashCode` apne fields se milte hain, to `HashSet<Point>` chalta hai. Inke bina saadi class objects ko identity se compare karti hai, aur `contains(new Point(1, 2))` `false` kehta hai, tab bhi jab wo point set me hai.

**Buri keys** chhote tests par theek dikhti hain. `x * 100 + y` tab tootta hai jab y 100 ya zyada ho sakta hai. `x + y` aur `x ^ y` (1, 5) aur (5, 1) ko ek hi key dete hain. `"1,5"` jaisi string chalti hai, par use banana 1 multiplication se kahin mehenga hai.

**Hal kiya udaharan 2.** Indore ke ek cinema me rows 1..30 hain aur ek row me 150 tak seats. Bookings `(2, 5) (2, 6) (1, 105) (3, 5) (2, 5) (3, 6) (3, 7) (1, 104)` hain. `M = 1000003` wali packed key aur pair set dono 1 double booking, (2, 5), aur 7 distinct seats paate hain. Key `r * 100 + c` (1, 105) ko 205 bana deti hai, wahi number jo (2, 5) ka hai. Ye ek jhoothi double booking batati hai aur sirf 6 seats.

Phir, har seat ke liye, program uske padosi (r, c + 1) ke baare me poochhta hai. 4 seats ka daayan padosi booked hai: (1, 104), (2, 5), (3, 5) aur (3, 6). Java me record set ka koi order nahi, to program print karne se pehle apni seats sort karta hai.

> **Note:** Yahi idea visited states rakhta hai. Grid par walk `visited` ko packed cells ke set ki tarah rakhti hai. 3 numbers wali state, jaise (x, y, d) jahan d 0 se 3 hai, `(x * M + y) * 4 + d` ki tarah pack hoti hai.
