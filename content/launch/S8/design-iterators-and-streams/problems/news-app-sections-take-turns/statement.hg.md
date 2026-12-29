`k` lists se baari baari stories dikhao, aur kisi list ko mute karne do.

`1` se `k` tak numbered `k` sections hain, har ek ki apni story ids ki list, nayi pehle. Sections baari lete hain: `1, 2, ..., k`, phir dobara `1`. Jis section me koi story nahi bachi, use chhod diya jaata hai.

**Class `HomeFeed` likho,** jo `k` lists se bani ho:

- `next()` baari ke order me agli story lautata hai, ya koi story na bachi ho to `-1`.
- `mute(s)` section `s` ko ab se chhupa deta hai aur uski abhi na dikhi stories ki ginti lautata hai. Pehle se muted section par `0` aata hai. Mute se agli baari kiski hai, ye nahi badalta, bas muted section chhoot jaata hai.

Baari section `1` se shuru hoti hai. Section `i` ki story ke baad agli ki talash `i` ke baad wale section se shuru hoti hai. Program har operation ka jawab print karta hai. C me `feed_new`, `feed_next` aur `feed_mute` likho.
