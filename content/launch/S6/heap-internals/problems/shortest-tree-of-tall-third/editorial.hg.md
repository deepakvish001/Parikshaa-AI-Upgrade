## Samasya

**Har ped ke baad sabse lambe ek tihai (upar round) ke sabse chhote ped ki unchai batao.**

```text
Input              Output
7                  5 9 9 9 11 11 10
5 9 2 12 11 3 10
```

1 se 3 pedon par group me ek ped hai, sabse lamba. 4 pedon se do, aur 7 par teen: 12, 11 aur 10, to aakhri cut-off 10 hai.

## Samasya samjho

- `k = (t + 2) / 3` ek tihai ko upar round karta hai.
- Group ped 1, 4, 7 aur aise aage ke baad ek se badhta hai.
- Barabar unchai wale har ped ki apni jagah hoti hai.

> **Note:** Jo rank chahiye wo peds aane ke saath khisakta hai, isliye akela fixed size wala heap kaafi nahi.

## Hal tak pahuncho

### Example 1: ek chhota naya ped aur badhta group

Unchaiyan 4, 6, 1, 3. Ek, do aur teen pedon ke cut-off 4, 6 aur 6 hain, ab tak ke sabse lambe. Chautha ped, 3, group ko do ka bana deta hai: 6 aur 4, to cut-off girkar 4 ho jaata hai.

**Kyun ye example?** Koi lamba ped aaye bina cut-off girta hai, sirf isliye ki group bada hua.

### Brute force

Har ped ke baad saari unchaiyan sort karke position k padho. 100000 pedon par ye 100000 baar sort hai, time limit se bahut zyada.

### Optimal

`k` sabse lambe min-heap me rakho, taaki uska top hi cut-off ho, aur baaki max-heap me. Top se lamba naya ped andar jaata hai aur top baaki me aata hai. Phir group `k` se chhota ho to baaki ka sabse lamba andar lao. Har ped par bas kuch heap steps hote hain.

## Code likho

Input padho, `cutOffs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:shortest-tree-of-tall-third-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: tihai ko neeche round karna, ya naye lambe ped ko sabse chhote sadasya ko bahar na karne dena.

**Khisakte rank ko follow karne ke liye seema ke dono taraf taiyaar rakho.**
