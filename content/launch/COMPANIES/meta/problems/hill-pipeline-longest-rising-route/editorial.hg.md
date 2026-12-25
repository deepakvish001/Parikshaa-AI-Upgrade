## Samasya

**Sabse zyada tank wala route batao jisme har kadam par height kam se kam 1 aur zyada se zyada d badhe.**

```text
Input   Output
5 2     4
5 2 3
4 4 0
7 0 5
1 0 0
8 0 0
```

Route 4, 5, 7, 8 left child se root hote hue right taraf chadhta hai, kadam 1, 2 aur 1.

## Samasya samjho

- Route tree me ek path hai, to wo root ke sabse paas wale tank par ek baar mud sakta hai.
- Har kadam 1 se `d` tak upar jaaye; barabar height nahi chalti.
- Akela tank bhi 1 ginta hai.

> **Note:** Route ko neeche wale sire se padho. Mud wale tank se dekho to ek taraf ghatti hai, doosri badhti.

## Hal tak pahuncho

### Example 1: ek mod

Root ki height 5, children ki 3 aur 7, aur d = 2 lo. Root se ek taraf 2 ghatta hai aur doosri taraf 2 badhta hai, to route 3, 5, 7 me 3 tank hain.

**Kyun ye example?** Isme ek hi tank ke dono taraf chahiye, aur wo kisi bhi child par ho sakte hain.

### Brute force

Har tank se shuru karke saare chadhte pipes follow karo. Lambi chadhti line par ye karodon kadam hain.

### Optimal

`up[u]` ko `u` se neeche jaati sabse lambi badhti chain maano, aur `down[u]` ko ghatti. Child 1 se d ooncha ho to `up` me judta hai, 1 se d neecha ho to `down` me. Top `u` wale best route me `up[u] + down[u] - 1` tank hain. Children ke number bade hain, to n se 1 tak loop chalao.

## Code likho

Input padho, `longestRoute` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:hill-pipeline-longest-rising-r-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sirf neeche jaane wale routes dekhna.

**Tree path do neeche jaati chains hain jo top node par milti hain.**
