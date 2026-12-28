Ek trained network ko naya kaam milta hai. Input ke paas ki layers pehle se kaam ki cheezein jaanti hain, isliye unhe kam badalna chahiye. Aakhri layer nayi hai aur bahut badal sakti hai. Saath hi, koi layer ek hi step mein door na phenki jaye sirf isliye ki uska push uske apne weights ke mukable bada hai.

Network mein layers $0, 1, \ldots, m-1$ hain; layer 0 input ke sabse paas hai. Har layer weights $w$ ka ek array hai, aur arrays ki **shapes alag alag** hain, 1 se 4 axes ke saath. Exercise chhota rakhne ke liye, layer ka loss uske weights ko usi shape ke diye gaye array `goal` ki taraf kheenchta hai, isliye uska gradient $w - \text{goal}$ hai.

Har step mein har layer apne numbers ke saath ye karti hai.

- **Push:** $u$ matlab gradient plus `decay` guna weights, dono step se pehle ke.
- **Layer ka rate:** aakhri layer ka rate `base` hai. Baaki har layer ka rate apne baad wali layer ke rate ka `fade` guna hai.
- **Trust:** $w$ ki length divided by $u$ ki length, par zyada se zyada `cap`. Array ki length uski **saari** entries ke squares ke sum ka root hai. Dono mein se koi length theek 0 ho to trust 1 hai.
- **Velocity:** nayi velocity matlab `keep` guna purani velocity plus rate guna trust guna $u$. Uski shape $w$ wali hai aur wo 0 se shuru hoti hai.
- **Weights:** nayi velocity $w$ mein se ghatayi jaati hai.

**`tune_layers(weights, goals, steps, base, fade, decay, keep, cap)` likho.** `weights` aur `goals` $m$ float arrays ki lists hain. `steps` steps ke baad ke weight arrays ki list return karo. Input arrays ko mat badalna.
