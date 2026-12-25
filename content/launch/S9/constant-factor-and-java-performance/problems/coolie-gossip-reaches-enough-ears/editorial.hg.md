## Samasya

**Har khabar ke liye wo pehli baatcheet batao jiske baad kam se kam k coolies ko wo pata ho.**

```text
Input   Output
4 3 3   2 2 3 -1
1 2
3 2
3 4
```

Chat 1, 1 aur 2 ko jodti hai. Chat 2 coolie 3 ko khabar 1 aur 2 deti hai, to dono chat 2 par 3 coolies tak pahunchti hain. Chat 3 khabar 1, 2 aur 3 coolie 4 tak le jaati hai, to khabar 3 chat 3 par 3 coolies tak pahunchti hai. Khabar 4 sirf coolie 3 aur 4 ko pata hai.

## Samasya samjho

- Baatcheet dono taraf chalti hai aur us waqt tak dono ko jo pata hai wahi use hota hai.
- Khabar kabhi bhulai nahi jaati, to uski ginti sirf badhti hai.
- `k = 1` par har khabar ka jawab 0 hai.

> **Note:** Saari khabrein unhi baatcheet se guzarti hain, to ek hi pass sabke liye kaafi ho sakta hai.

## Hal tak pahuncho

### Example 1: line me teen coolie

Chats (1,2), (2,3) aur k = 3: chat 1 ke baad coolie 1 aur 2 ke paas khabar 1 aur 2 hai. Chat 2 me coolie 3 ko khabar 1 aur 2 milti hai, aur coolie 2 ko khabar 3. Khabar 1 aur 2 ka jawab 2, khabar 3 ka -1.

**Kyun ye example?** Isse dikhta hai ki baatcheet ke dono log alag cheezein seekhte hain.

### Brute force

Ek ek khabar ko saari baatcheet me follow karo. Ye 12000 guna 60000, lagbhag 700 million steps hain.

### Optimal

Har coolie ko khabron ka ek bitset do. Baatcheet par OR lo. Jo bits ek side par nahi the wo wahan naye hain, aur har ek apni khabar ki ginti me 1 jodta hai. Aise jod zyada se zyada n² hote hain. Aur tez karne ke liye ginti tirchhi rakho: plane `p` me saari gintiyon ka bit `p` hai, aur mask jodna planes par ripple carry hai. Har counter ko `2^w - (k-1)` se shuru karo, to sabse upar se nikla carry wahi pal hai jab wo k tak pahunchta hai.

## Code likho

Input padho, `enoughAt` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:coolie-gossip-reaches-enough-e-run]]

Time complexity O(m · n / 64 + n²) hai aur extra space O(n² / 64) hai.

Aam galti: ye sochna ki coolie i ko kya pata hai usse khabar i ki pahunch pata chalti hai. Ye ek hi table ki row aur column hain.

**Jab bahut saare sources ke liye wahi walk dohrani ho, to har source ko ek bit do aur ek hi baar chalo.**
