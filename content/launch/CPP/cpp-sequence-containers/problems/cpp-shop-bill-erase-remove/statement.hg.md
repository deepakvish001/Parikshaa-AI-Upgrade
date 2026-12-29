Bill par do functions likho; bill prices ka `vector<int>` hai, items counter par rakhe jaane ke order mein.

- `int cancelPrice(vector<int>& bill, int p)`: har wo item hatao jiski price theek `p` ho.
- `int dropCheaper(vector<int>& bill, int m)`: har wo item hatao jiski price `m` se **kam** ho.

Dono baaki items ka order rakhte hain, vector chhota karte hain, aur kitne items hate wo lautaate hain.

Program items jodta hai aur inhe call karta hai. Har call ke baad wo hataaye items ki ginti, bache items, unka total aur aakhri item print karta hai. Ant mein poora bill.
