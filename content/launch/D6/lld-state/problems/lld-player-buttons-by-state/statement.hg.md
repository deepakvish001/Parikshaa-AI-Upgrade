**`StoppedState`, `PlayingState`, `PausedState`, `HeldState` aur `Player` classes likho**, taaki teen button wahi karein jo abhi ka state kehta hai.

`PlayerState` interface diya hua hai: `name()`, `press(player)`, `skip(player)` aur `hold(player)`. State apna kaam us player ke methods call karke karta hai jo use milta hai.

- `StoppedState()`, naam `stopped`: `press` bajana shuru karta hai. `skip` agle track par jaata hai aur stopped rehta hai; aakhri track ke baad track 1 aata hai.
- `PlayingState()`, naam `playing`: `press` pause karta hai. `skip` agle track par jaata hai aur bajta rehta hai; aakhri track par wo ruk jaata hai aur track 1 par jaata hai.
- `PausedState()`, naam `paused`: `press` aage bajata hai. `skip` rok deta hai aur track 1 par jaata hai.
- Teeno mein `hold` ek `HeldState` mein le jaata hai jo pehle wala state object yaad rakhta hai.
- `HeldState(before)`, naam `held`: `press` aur `skip` kuch nahi karte. `hold` **wahi object `before`** wapas rakhta hai.

`Player(tracks)` track 1 par stopped shuru hota hai aur uske ye methods hain:

- `press()`, `skip()`, `hold()`: button abhi ke state ko do.
- `tracks()`, `track()`, `setTrack(number)`: kitne tracks hain, abhi ka track, use badlo.
- `state()`, `setState(state)`: state object do aur badlo.
- `show()`: state ka naam aur track, jaise `playing 2`.

Program ke paas apna ek state hai, `AdState`, yaani vigyapan. Wo use `setState` se kisi bhi player mein kabhi bhi rakh sakta hai, aur kuch skips ke baad wo apne se pehle wale state par laut aata hai. Hold hone par wo baaki sab ki tarah naya `HeldState` maangta hai.

Python mein methods ke naam `set_track` aur `set_state` hain.
