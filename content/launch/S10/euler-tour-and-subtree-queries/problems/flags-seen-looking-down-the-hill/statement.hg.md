Har village ke liye gino ki wahan khada visitor neeche dekh kar kitne flags dekhta hai.

- `n` villages tree banate hain. Village `1` sabse upar hai; har doosre village `v` se ek raasta `parent[v]` tak hai.
- `u` `v` ke **neeche** hai agar `u` se upar jaate hue `v` aata ho; `v` khud bhi gina jaata hai.
- Har flag ka top `h[v]` height par hai.
- Village `v` se **`v` ke neeche wale village `u` ka flag tab dikhta hai jab wo `v` se `u` tak ke raaste ke har flag se strictly unchha ho** (`v` ka flag shaamil, `u` ka nahi). To village `v` ka apna flag hamesha dikhta hai.

**Har village `v` ke liye batao ki wahan se kitne flags dikhte hain.**

Function `seenFlags(n, parent, h)` likho (Python aur C me: `seen_flags`) jo `n` counts lautaye.
