Ek canal office ke paas table $X$ hai: har din ki ek row, har chhote gauge ka ek column. `k` jagahon mein se har ek ke liye use lambai `d` ka weight vector $w$ chahiye jo

$$f(w) = \tfrac{1}{2} \, w^\top M w - b^\top w, \qquad M = X^\top X + \lambda I$$

ko jitna ho sake chhota kare. Har jagah ka apna right side $b$ hai, yaani array `B` ka ek column. Gauges 20000 tak ho sakte hain, aur tab floats ki `d` by `d` table 3.2 GB leti. Judge 256 MB deta hai.

Isliye office **rounds** mein kaam karta hai. $j$ rounds ke baad ek jagah sirf wo vectors use kar sakti hai jo aise likhe ja sakein

$$c_1 b + c_2 M b + c_3 M^2 b + \dots + c_j M^{j-1} b$$

jahan $c_1, \dots, c_j$ koi bhi numbers hain. Inmein jiska $f$ sabse chhota ho, use $w_j$ kaho; aisa theek ek hi hota hai. Bina kisi round ke $w_0 = 0$ hai.

Ek jagah us pehle $j$ par **rukti** hai (0 bhi gina jaata hai) jahan $\|b - M w_j\| \le \text{tol} \cdot \|b\|$ ho; $\|\cdot\|$ aam lambai hai. Agar `rounds` tak aisa na ho, to wo $j = \text{rounds}$ par rukti hai. Har jagah apne aap rukti hai: jo ruk gayi, wo apna $w_j$ rakhti hai jabki baaki chalti rehti hain.

**`best_in_reach(X, lam, B, tol, rounds)` likho.** `X` shape `(n, d)` ka float array hai aur `B` shape `(d, k)` ka. Shape `(d, k)` ka float array return karo jiske columns wo $w_j$ hain jahan jagahen ruki. `B` ka zeros wala column zeros ka column deta hai. Inputs ko mat badalna.
