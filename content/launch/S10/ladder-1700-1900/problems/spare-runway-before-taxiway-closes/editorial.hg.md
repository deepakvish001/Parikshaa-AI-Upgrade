## Samasya

**Naye runway ke liye ek junction chuno ki sabse buri closure me kam se kam planes phansein.**

```text
Input         Output
6 5 1         8 4
0 2 3 9 3 5
1
1 2
2 3
3 4
1 5
5 6
```

Airport junction 1 se do arms hai. Lambi arm me 14 planes hain aur chhoti me 8. Lambi arm ke aakhri sire par runway wahan ki har closure bacha leta hai, to 8 bachta hai.

## Samasya samjho

- Closure planes tabhi phansa sakti hai jab wo taxiway do hisson ka akela link ho.
- Jis hisse me pehle se runway hai wo kabhi nahi phansta.
- Naya runway theek unhi door hisson ko bachata hai jinme wo hai.

> **Note:** Search tree runway wale junction se banao. Tab har critical taxiway ke paas wale side me runway hota hai, aur dikkat sirf door wale side me ho sakti hai.

## Hal tak pahuncho

### Example 1: do chhoti arms

Junction 1 par runway lo, junction 2 par 4 planes aur junction 3 par 6 planes, dono 1 se jude. Values 4 aur 6 hain. 3 par runway se 4 bachta hai, 2 par runway se 6, aur 1 par runway se 6. To junction 3, 4 ke saath jeetta hai.

**Kyun ye example?** Isse dikhta hai ki naya runway ek value hataata hai aur doosri arm jawab tay karti hai.

### Brute force

Har junction aur har closure try karke har baar search karo. 40000 junctions par ye karib 10^15 steps hai.

### Optimal

Har junction ke entry time aur sabse kam reachable time se critical taxiways nikaalo. Har ek ki value uske neeche ke planes hain, ya 0 agar neeche runway hai. `x` par runway root se `x` tak ke path ki values khatam karta hai. To har junction ke liye child branches ki sabse badi aur doosri badi value rakho, aur upar se neeche jao: child ki bahar wali value hai parent ki bahar wali value aur sabse acchi sibling branch me se badi. `x` ka result uski bahar wali value aur sabse acchi child branch me se bada hai. Sabse chhota result lo.

## Code likho

Input padho, `spareRunway` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:spare-runway-before-taxiway-cl-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: parent ko junction number se skip karna. Do parallel taxiways ho to sirf wahi skip karo jisse aaye ho.

**Ek edge hatane ka sawaal bridges ka sawaal hai, aur ek extra accha node ek path ko cancel karta hai.**
