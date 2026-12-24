## Samasya

**Tower clusters gino aur sabse bade cluster ka size nikalo.**

```text
Input   Output
3 4     3 3
##.#
.#.#
#...
```

Upar-baayen teen jude towers hain, daayen column me do, aur ek tower akela hai. To 3 clusters hain aur sabse bade me 3 towers.

## Samasya samjho

- Har `#` cell ek node hai.
- Do nodes ke beech edge tabhi hai jab cells ki side mili ho.
- Koi `#` na ho to jawab `0 0` hai.

> **Note:** Graph input me likha nahi hai. Map khud graph hai, aur har cell ke zyada se zyada chaar padosi hain.

## Hal tak pahuncho

### Example 1: ek L shape aur ek akela tower

Rows `#..`, `##.` aur `..#` lo. Pehli search upar-baayen se shuru hoti hai, phir neeche wale aur uske daayen cell tak jati hai: 3 towers. Neeche-daayen wala tower sirf corner se chhoota hai, to doosri search use akela paati hai. Jawab 2 clusters, sabse bada 3.

**Kyun ye example?** Corner se chhoona theek wahi jagah hai jahan niyam ko dheela padhne par galti hoti hai.

### Brute force

Har tower ko apna label do aur chhota label baar baar failao. 500 by 500 map par lambe ghumavdaar cluster me bahut zyada rounds lagte hain.

### Optimal

Cells ko ek ek karke dekho. Koi unseen tower mile to ek cluster jodo aur stack se search chalao. Push karte hi cell mark karo, taaki wo ek hi baar andar jaye. Jitne cells pop hue wahi us cluster ka size hai. Har cell ek hi baar sambhala jata hai.

## Code likho

Input padho, `towerClusters` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tower-map-connected-clusters-run]]

Time complexity O(r · c) hai aur extra space O(r · c) hai.

Aam galti: bina soche recursion use karna. 250000 cells ka cluster call stack overflow kar deta hai.

**Grid ek aisa graph hai jise banane ki zaroorat nahi.**
