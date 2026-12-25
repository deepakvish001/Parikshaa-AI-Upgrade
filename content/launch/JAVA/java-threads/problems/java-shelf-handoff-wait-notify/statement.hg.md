Post office mein clerk aur postman ke beech ek shelf hai jisme **ek hi chitthi** aati hai.

**Class `Shelf` likho** jisme do methods hon, dono shelf par hi `wait` aur `notify` ya `notifyAll` use karein:

- `synchronized void put(String letter) throws InterruptedException`: jab tak shelf bhara hai, ruko. Phir chitthi rakho.
- `synchronized String take() throws InterruptedException`: jab tak shelf khali hai, ruko. Phir chitthi uthao aur return karo.

Iske aas paas ka program likha hua hai. Har `put` aur `take` apne thread mein chalta hai. Kabhi kabhi ghanti bajti hai: program shelf par so rahe har thread ko jaga deta hai, jabki kuch badla nahi. Jaga hua thread jo ab bhi kaam nahi kar sakta, use phir sona chahiye. Ek waqt par ek se zyada thread kabhi intezaar nahi karta.
