Harpreet ke orchard me `n` drip junctions hain jo `n - 1` pipes se jude hain, isliye kisi bhi do junctions ke beech theek ek raasta hai. Har pipe ki ek length metre me hai aur wo ya to nayi hai ya purani.

Mitti nikalne ke liye wo ek junction se doosre junction tak ek route par tez pressure se paani bhejta hai. Route koi pipe do baar use nahi karta. Purani pipes aasani se tootti hain, isliye **route me zyada se zyada `k` purani pipes ho sakti hain**.

**Aise route ki sabse badi total length nikalo.** Zero pipes wale route (ek junction) ki length 0 hai.

Function `longest_run(n, k, u, v, len, old)` (C++, Java aur JavaScript me: `longestRun`) likho. Pipe `i` junctions `u[i]` aur `v[i]` ko jodti hai, `len[i]` metre lambi hai (Python me is argument ka naam `length` hai), aur purani ho to `old[i]` 1 hai.
