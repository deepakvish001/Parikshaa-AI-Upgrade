## Samasya

**Sabse saste anchors lo taaki mast unke hull ke strictly andar ho.**

```text
Input     Output
4         12
2 0 5
-1 2 3
-1 -2 4
0 3 10
```

Anchors 1, 2 aur 3 east, north-west aur south-west me hain. Padosiyon ke beech koi gap 180 degree tak nahi pahunchta, aur kharcha 12 hai.

## Samasya samjho

- Safety sirf anchor ki direction se tay hoti hai, to har direction ka sabse sasta rakho.
- Boundary nahi chalti.
- Saare kharche positive hain, to sabse chhota safe set kaafi hai.

> **Note:** Safe ka matlab hai ki origin se guzarta koi closed half plane saari chuni directions nahi rakhta.

## Hal tak pahuncho

### Example 1: ek cross

East, north, west aur south wale anchors me koi safe triangle nahi: kisi bhi teen me ek opposite joda hota hai, aur mast us edge par baithta hai. Chaaron saath me safe hain.

**Kyun ye example?** Yahi case sirf triangle wala solution chhod deta hai.

### Brute force

Teen aur chaar anchors ke saare sets try karo. 30000 anchors par ye lagbhag 10^17 sets hain.

### Optimal

Minimal safe set ya teen directions hai jinke saare gaps 180 se kam hain, ya do opposite jode. Doosra case wo do sabse sasti lines hain jinpar dono directions hain. Triangle ke liye directions ko unke opposites ke saath sort karo, taaki position i ka opposite i + m/2 ho. a fix karo. b ko a ke baad aadhe chakkar me lo. Tab c ko a ke opposite aur b ke opposite ke strictly beech hona chahiye. Yaani -a ke baad wale khule aadhe chakkar me c, -b se pehle: sabse sasta ordered pair, ek position par c ka kharcha plus baad ki position par opposite direction ka kharcha. Segment tree sabse sasta first, sabse sasta second aur sabse sasta ordered pair rakhta hai, aur do children constant time me judte hain.

## Code likho

Input padho, `cheapestAnchors` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cheapest-guy-wires-around-mast-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: chaar anchors wala case bhoolna, ya do opposite anchors ko triangle me aane dena.

**Jab condition arcs par ho, to opposite directions jodo aur har partner ek range ban jaata hai.**
