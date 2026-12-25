School quiz har pupil ka score rakhta hai. Din bhar points jude aur kate jaate hain, aur anchor baar baar sabse achhe kuch naam padhta hai.

**Class `Board` likho** jisme ye methods hon:

- `void add(String name, int points)` pupil ke score mein `points` jodta hai. Naya pupil `0` se shuru hota hai. `points` negative ya zero ho sakte hain.
- `void drop(String name)` pupil ko hataata hai. Aisa pupil na ho to kuch nahi hota.
- `Integer score(String name)` score deta hai, ya pupil board par na ho to `null`.
- `List<String> top(int k)` sabse achhe `k` pupils ke naam deta hai (board chhota ho to kam): bada score pehle, barabar score alphabetical order mein.

`top` se mili list baad mein board badalne par **nahi badalni** chahiye.
