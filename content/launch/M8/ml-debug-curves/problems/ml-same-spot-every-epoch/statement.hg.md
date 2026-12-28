Ek model awaaz se pakshi ka naam batana seekhta hai. Recordings **har epoch mein ek hi kram** se padhi jaati hain, aur loss baar baar uchhalta hai. Kahin kuch recordings kharab hain. Ek tool loss log padh kar batata hai ki kaunsi.

**`steady_spot(loss, n, b, w)` ko kya karna chahiye.** `loss` mein $T$ losses hain, har training step ka ek. `n` recordings hain, pehli se aakhri tak ek baar mein `b` padhi jaati hain. Jab `b` se `n` poora divide na ho, to epoch ka aakhri batch **chhota** hota hai; wo bhi ek step hai. Phir agla epoch recording 0 se shuru hota hai. Log epoch ke beech mein bhi ruk sakta hai. Steps, slots aur recordings 0 se gine jaate hain.

1. Step ka **slot** apne epoch ke andar uske batch ki jagah hai.
2. Step $s$ par trend un losses ka mean hai jo $s - w$ se $s + w$ tak ke steps par hain, step $s$ bhi shaamil. Log ki shuruaat se pehle ya ant ke baad ke steps hote hi nahi: mean sirf un par hai jo hain.
3. Step $s$ ka excess uska loss minus wahan ka trend hai.
4. Slot ka score uske sab steps ke excess ka **median** hai (ginti even ho to beech ke do ka mean).
5. Jawab sabse bade score wala slot hai. `1e-9` se kam farq wale scores barabar hain, aur tab sabse chhota slot jeetta hai. `(slot, first, last, score)` return karo, jahan `first` aur `last` us slot ke batch ki pehli aur aakhri recording hain.

**Kya dikhta hai.** Lab ke apne test set par, 600 recordings, ek baar mein 50, bahut saare epochs, tool sahi hai. Pakshiyon ke set par wo har kuch epochs baad alag slot batata hai, aur score 0 ke paas hai jabki spikes bade hain. Ek saathi ko ek repair mila. Ab lambe logs sahi hain, par sirf kuch epochs wale logs ab bhi galat slot aur galat score dete hain.

Program chalta hai. **Jo bhi galat hai sab dhoondho aur `steady_spot` ko theek karo.** Inputs ko mat badalna. Baaki program sahi hai.
