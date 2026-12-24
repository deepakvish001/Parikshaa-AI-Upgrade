Ek news app me `k` sections hain, `1` se `k` tak numbered. Har ek ki apni story ids ki list hai, nayi pehle. Home page ek baar me ek story dikhata hai, aur sections baari lete hain: `1, 2, ..., k`, phir dobara `1`. Jis section me koi story nahi bachi, use chhod diya jaata hai. Reader kisi section ko mute bhi kar sakta hai, phir uski bachi stories kabhi nahi dikhti.

**Class `HomeFeed` likho,** jo `k` lists se bani ho:

- `next()` baari ke order me agli story lautata hai, ya koi story na bachi ho to `-1`.
- `mute(s)` section `s` ko ab se chhupa deta hai aur batata hai ki uski kitni stories abhi dikhni baaki thi. Pehle se muted section ko mute karne par `0` aata hai. Mute se agli baari kiski hai, ye nahi badalta, bas muted section chhoot jaata hai.

Baari section `1` se shuru hoti hai. Section `i` ki story ke baad agli ki talash `i` ke baad wale section se shuru hoti hai. Program har operation ka jawab print karta hai. C me `feed_new`, `feed_next` aur `feed_mute` likho.
