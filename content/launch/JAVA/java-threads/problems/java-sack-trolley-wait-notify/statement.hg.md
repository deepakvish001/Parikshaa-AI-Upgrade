Ek trolley banao jisme zyada se zyada `c` sacks aayein: bhari ho to rakhne wala ruke, khaali ho to utaarne wala ruke. Sacks jis order mein aaye usi mein jaate hain (sabse purana pehle).

**Class `Trolley` likho** jisme constructor `Trolley(int c)` aur do methods hon jo trolley par hi `wait` aur `notifyAll` use karein:

- `synchronized void put(int weight) throws InterruptedException`: jab tak trolley par `c` sacks hain, ruko. Phir sack rakho.
- `synchronized int take() throws InterruptedException`: jab tak trolley khali hai, ruko. Phir sabse purana sack utaro aur uska weight return karo.

Iske aas paas ka program likha hua hai. Har turn mein kai porters (jo `put` call karte hain) ya kai loaders (jo `take` call karte hain) ek saath aate hain, har ek apne thread mein. Har turn ke baad program har sone wale ko ek baar jagata bhi hai: jo thread ab bhi kaam nahi kar sakta use phir sona chahiye.
