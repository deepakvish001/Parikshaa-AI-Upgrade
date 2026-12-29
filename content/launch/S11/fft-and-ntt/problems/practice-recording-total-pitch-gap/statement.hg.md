Ek recording me `n` notes hain, har note ki pitch `1` se `10` tak. Ek chhote phrase me `m` notes hain.

Phrase ko recording par aise rakha ja sakta hai ki wo note `s` se shuru ho aur notes `s, s+1, ..., s+m-1` ko dhake. Us start ka **gap** saari `m` jagahon par `|recording pitch − phrase pitch|` ka jod hai.

**Har start `s = 1, 2, ..., n−m+1` ka gap nikalo.**

Function `pitchGaps(recording, phrase)` likho (Python aur C me: `pitch_gaps`) jo ye numbers kram se lautaye.
