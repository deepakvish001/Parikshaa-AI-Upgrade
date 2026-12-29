`s` ke wo substrings gino jo mirror me dekhne par bilkul same dikhte hain.

Kaanch ke peeche se letters ulte kram me dikhte hain aur har letter flip hota hai:

- `i`, `l`, `o`, `v`, `w`, `x` waise hi dikhte hain;
- `b`, `d` jaisa dikhta hai, aur `d`, `b` jaisa;
- `p`, `q` jaisa dikhta hai, aur `q`, `p` jaisa;
- baaki koi letter kisi letter jaisa nahi dikhta.

**Stretch** `s` ke padosi letters ka non-empty tukda hai. Wo **glass safe** hai agar peeche se dikhne wala text bilkul stretch hi ho. `bod` glass safe hai, par `bob` nahi.

**Glass safe stretches gino.** Alag jagah ke stretches alag gine jaate hain, chahe text same ho.

Function `countMirror(s)` likho (Python aur C me: `count_mirror`).
