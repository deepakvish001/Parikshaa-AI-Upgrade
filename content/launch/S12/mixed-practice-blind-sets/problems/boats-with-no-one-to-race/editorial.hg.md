## Samasya

**Har race me wo boats gino jinke liye paas ki lambai wali koi doosri boat race me nahi.**

```text
Input          Output
5 3 2          1
5 12 6 20 13   1
1 3            3
1 5
2 4
```

Sample 1 ki race 1 me lambaiyaan 5, 12 aur 6 hain aur D = 2. 5 aur 6 me fark 1 hai, to wo jodi banti hain. 12 wali ka koi nahi, to jawab 1 hai.

## Samasya samjho

- Partner usi race ke andar hona chahiye.
- Ek boat kai boats ki partner ho sakti hai.
- D ke barabar fark chalta hai.

> **Note:** Race lambi karne se usme pehle se maujood boat ke baithne ki wajah sirf kam ho sakti hai.

## Hal tak pahuncho

### Example 1: teen boats

D = 1 aur lambaiyaan 4, 9, 5 lo. Race 1 se 3 me 4 aur 5 jodi banti hain aur sirf 9 baithti hai. Race 1 se 2 me 4 aur 9 dono baithti hain.

**Kyun ye example?** Wahi boat ek race me baithti hai aur lambi race me nahi.

### Brute force

Har race ki lambaiyaan sort karke padosi check karo. 40000 boats ki 40000 races par ye bahut slow hai.

### Optimal

Boat i ke liye L sabse paas wali pehle ki entry ho jiski lambai D ke andar hai, aur R sabse paas wali baad ki. Lambaiyon par ek segment tree, jo sabse nayi position rakhe, inhe dhoondhta hai. Boat i race l..r me theek tab baithti hai jab L < l ≤ i ≤ r < R. Races ko l ke kram me answer karo. l jab L + 1 ho tab boat i on hoti hai, aur l ke i se aage jaate hi off. On boats me i ≤ r wali gino aur R ≤ r wali ghatao. Do Fenwick trees dono kaam karte hain.

## Code likho

Input padho, `sitOut` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:boats-with-no-one-to-race-run]]

Time complexity O((n + q) log n) hai aur extra space O(n + q) hai.

Aam galti: sirf sabse paas ki lambai wali boat ko partner rakhna. Thodi kam paas lambai wali list me zyada nazdeek khadi ho sakti hai.

**"Andar koi partner nahi" ko dono taraf ki do deewaron me badlo aur sweep karo.**
