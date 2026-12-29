Us tool mein **bugs dhoondho** jo loss log padhkar batata hai ki kaunsa batch baar baar spike laata hai. Recordings **har epoch mein same order** mein padhi jaati hain.

**`steady_spot(loss, n, b, w)` ko aise kaam karna chahiye.** `loss` mein $T$ losses hain, har training step ka ek. `n` recordings hain, pehli se aakhri tak ek baar mein `b`. `b`, `n` ko poora divide na kare to epoch ka aakhri batch **chhota** hai; wo bhi ek step hai. Agla epoch phir recording 0 se. Log epoch ke beech ruk sakta hai. Steps, slots aur recordings 0 se gine jaate hain.

1. Step ka **slot** uske epoch ke andar uske batch ki jagah hai.
2. Step $s$ par trend, steps $s - w$ se $s + w$ (s samet) ke losses ka mean hai. Log ke bahar ke steps hote hi nahi: jo hain unka average lo.
3. Step $s$ ka excess uska loss minus wahan ka trend hai.
4. Slot ka score uske saare steps ke excess ka **median** hai (even ginti mein beech ke do ka mean).
5. Jawab sabse bade score wala slot hai. `1e-9` se paas wale scores barabar hain; tab chhota slot jeetta hai. `(slot, first, last, score)` return karo, `first` aur `last` us batch ki pehli aur aakhri recording.

**Kya dikhta hai.** 600 recordings, ek baar mein 50, kai epochs: tool sahi hai. Doosre set par har kuch epochs baad alag slot batata hai, score 0 ke paas, jabki spikes bade hain. Ek repair se lambe logs sahi hue, lekin chhote logs abhi bhi galat slots aur scores dete hain.

**Jo bhi galat hai dhoondho aur `steady_spot` theek karo.** Inputs ko mat badalna. Baaki program sahi hai.
