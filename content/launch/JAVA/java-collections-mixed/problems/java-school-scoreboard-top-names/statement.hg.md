Class `Board` likho, jo har pupil ka quiz score rakhe jab points judte aur ghat-te hain.

- `void add(String name, int points)`: score mein `points` jodo. Naya pupil `0` se shuru. `points` negative ya zero ho sakte hain.
- `void drop(String name)`: pupil hatao; na ho to kuch nahi.
- `Integer score(String name)`: score, ya board par na ho to `null`.
- `List<String> top(int k)`: best `k` pupils ke naam (board chhota ho to kam): zyada score pehle, barabar score alphabetical order mein.

`top` se mili list board ke baad ke badlaav se **nahi badalni** chahiye.
