Do players pehle `k` lowercase letters se ek hi string banate hain, baari-baari: har baari me aakhir me theek ek letter judta hai. `m` **banned phrases** hain. Jiske letter se koi banned phrase ban jaaye, wo turant haar jaata hai. Koi baari chhod nahi sakta.

Tumhe `q` openings di gayi hain: pehle se bani strings, jinme koi banned phrase nahi. Har ek ke liye baari us player ki hai jise hum *first* kahenge, aur dono perfect khelte hain. Jo jeet force kar sakta hai wo **jitni jaldi ho sake** khatam karna chahta hai; jise haarna hi hai wo **jitna ho sake** tikta hai.

**Har opening ke liye batao ki first player jeetta hai ya haarta hai, aur kitne aur letters ke baad** (haarne wala gin kar). Agar kisi ko haarne par majboor nahi kiya ja sakta, to `FOREVER` kaho.

Function `gameResults(k, words, openings)` likho (Python aur C me: `game_results`) jo har opening ke liye ek string lautaye: `WIN t`, `LOSE t` ya `FOREVER`.
