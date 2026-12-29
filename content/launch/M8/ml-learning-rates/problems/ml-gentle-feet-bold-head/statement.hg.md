Input ke paas chhote rates aur har layer ke trust ratio ke saath layers ko fine-tune karo.

Layers $0, 1, \ldots, m-1$ hain, layer 0 input ke sabse paas. Har ek ek weight array $w$ hai, 1 se 4 axes ke **alag shapes**. Layer ka loss use usi shape ke diye array `goal` ki taraf kheenchta hai, to uska gradient $w - \text{goal}$ hai.

Har step mein har layer apne numbers se ye karti hai:

- **Push:** $u$ gradient plus `decay` guna weights hai, dono step se pehle ke.
- **Layer rate:** aakhri layer ka rate `base` hai. Har doosri layer ka rate apne baad wali layer ke rate ka `fade` guna.
- **Trust:** $w$ ki length divide $u$ ki length, zyada se zyada `cap`. Length **saari** entries ke squares ke sum ka root hai. Koi bhi length theek 0 ho to trust 1.
- **Velocity:** nayi velocity, `keep` guna purani plus rate guna trust guna $u$. Iska shape $w$ jaisa hai aur ye 0 se shuru hoti hai.
- **Weights:** $w$ se nayi velocity ghatao.

**`tune_layers(weights, goals, steps, base, fade, decay, keep, cap)` likho.** `weights` aur `goals` $m$ float arrays ki lists hain. `steps` steps ke baad weight arrays ki list return karo. Input arrays ko mat badalna.
