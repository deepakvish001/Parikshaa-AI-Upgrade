## Samasya

**Upar-baayen se neeche-daayen tak kam se kam takhton me paar karo.**

```text
Input     Output
1 7 2     -1
..~.~~.
```

Pehla map ek row hai. Takhta ek paani wala cell paar karta hai, par aakhri gap me do paani wale cells hain, to agla sookha cell 3 door hai aur jawab -1 hai.

## Samasya samjho

- Har sookha cell ek node hai.
- Side wale sookhe cell par step ki cost 0 hai.
- Ek direction me 2 se `L` cells ki chhalang ki cost 1 hai.

> **Note:** Lambai 1 ka takhta kabhi nahi chahiye, kyunki paidal wahi kaam muft me hota hai.

## Hal tak pahuncho

### Example 1: ek patli nadi

`L = 2` aur rows `.~.`, `.~.` aur `.~.` lo, school neeche-daayen. Baayen column me neeche chalo, kisi bhi row me beech wale column par ek takhta daalo, aur aage chalo. Jawab 1.

**Kyun ye example?** Isse dikhta hai ki pehle chalna ya pehle koodna, cost same hai; sirf takhton ki ginti matter karti hai.

### Brute force

Har sookhe cell ko uske moves se update karte raho jab tak badlaav band na ho. Ghumavdaar raaste par 90000 cells ke hazaaron rounds lagte hain.

### Optimal

Cost sirf 0 aur 1 hai, to heap ki zaroorat nahi. Un cells ki list rakho jinhe `p` takhte chahiye. Muft step isi list me judta hai, takhta `p + 1` wali list me. Cell baad wali list me ho kar bhi paidal mil sakta hai, to uski value ghatne do, aur dobara aane par skip karo.

## Code likho

Input padho, `fewestPlanks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:flood-planks-reach-the-school-run]]

Time complexity O(r · c · L) hai aur extra space O(r · c) hai.

Aam galti: cell ki value pehli baar dikhte hi pakki kar dena, chahe use takhte ne paaya ho.

**Cost 0 aur 1 ho to priority queue ki jagah do lists kaafi hain.**
