## Samasya

**Borewells aur pipelines ke sabse kam total me har gaon tak paani pahunchao.**

```text
Input     Output
4 3       14
5 8 9 3
1 2 2
2 3 4
3 4 7
```

Gaon 1 aur 4 ke borewells 8 ke hain, pipelines 1-2 aur 2-3 6 ki, to total 14. 7 wali pipeline 3-4, 3 wale borewell se haar jati hai.

## Samasya samjho

- `b_i` gaon `i` ko akele paani dene ki keemat hai.
- Pipeline ek keemat wali edge hai.
- Jude hue gaon ke har group ko kam se kam ek borewell chahiye.

> **Note:** Borewell gaon ki property lagti hai, par use ek common source tak ki edge bana sakte hain. Phir sirf edges bachti hain.

## Hal tak pahuncho

### Example 1: ek chain jisme ek borewell bahut sasta hai

Borewells 4, 20 aur 20 lo, pipelines 1-2 3 ki aur 2-3 25 ki. Sorted links 3, 4, 20, 20 aur 25 hain. 3 aur 4 lo. Agla link, gaon 2 se source 20 me, kuch naya nahi jodta. Gaon 3, 20 leta hai. Total 27.

**Kyun ye example?** Isme ek gaon padosi se paani leta hai aur doosra apna borewell pasand karta hai.

### Brute force

Pipelines ka har set try karo, phir har group ka sabse sasta borewell jodo. 30000 pipelines ke sets kisi computer ke bas me nahi.

### Optimal

Node 0 banao aur use gaon `i` se `b_i` keemat par jodo. Ab har gaon ko sabse kam keemat me node 0 tak pahunchna hai, yani sabse sasta spanning tree. Saare links sort karo aur link tabhi rakho jab union-find kahe ki dono sire alag groups me hain.

## Code likho

Input padho, `cheapestWater` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:borewell-or-pipeline-every-vil-run]]

Time complexity O((n + m) log(n + m)) hai aur extra space O(n + m) hai.

Aam galti: theek ek hi borewell khodna. Aksar do borewells ek lambi pipeline se saste hote hain.

**Node par lagi keemat ek extra node tak ki edge ban sakti hai.**
