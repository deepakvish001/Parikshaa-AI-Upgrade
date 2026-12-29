Players line me intezaar karte hain: aage wala ek baari khelta hai aur peechhe chala jaata hai. `q` commands process karo:

- `J x`: player `x` peechhe judta hai (abhi line me nahi);
- `L x`: player `x` jahan khada hai wahin se nikal jaata hai (line me hai);
- `T`: aage wala khelta hai aur peechhe jaata hai. Uska number print karo, ya `EMPTY`;
- `N`: agli baari kiski hai print karo, ya `EMPTY`.

**Har `T` aur `N` ka jawab print karo.**

Nikalne par line search nahi karni. Chaar functions likho: `joinPlayer(x)`, `leavePlayer(x)`, `takeTurn()` aur `nextPlayer()` (Python aur C me: `join_player`, `leave_player`, `take_turn` aur `next_player`). Aakhri do khaali line par `-1` lautaate hain. Poore run me har command average `O(1)` ka hona chahiye.
