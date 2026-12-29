**Kind 2 ke har event ka jawab do: kisi branch ki slip me abhi kitni ranges hain.**

- `n` stations ek tree banate hain. Station `1` final dock hai. Har doosra station `v` apne parent `par_v` ko feed karta hai, jahan `par_v < v`.
- Station `v` ki **branch** matlab `v` aur wo saare stations jo use seedhe ya doosron ke through feed karte hain.
- Har station par ek crate hai. Crates ke serial numbers `1` se `n` hain, har ek theek ek baar.
- Branch ki slip uske serial numbers ko ranges me likhti hai, hamesha kam se kam. Jaise `3, 4, 5, 9` ko do ranges chahiye: `3-5` aur `9-9`.

`q` events hote hain:

- `1 u v`: stations `u` aur `v` ke crates aapas me badal diye jate hain.
- `2 v 0`: `v` ki branch ki slip me abhi kitni ranges hain?

Function `answerDispatcher(n, parent, serial, queries)` likho (Python aur C me: `answer_dispatcher`).
