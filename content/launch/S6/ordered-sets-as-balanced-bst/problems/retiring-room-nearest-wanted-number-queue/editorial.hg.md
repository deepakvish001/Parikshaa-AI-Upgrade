## Samasya

**Yatriyon ko kram se serve karo aur har ek ko uske chahe room ke sabse paas wala khaali room do; sab bhare hon to rukna padta hai.**

```text
Input    Output
3 6      1 2
1 2 10   2 1
2 2 5    3 3
3 1 20   7 1
4 3 4    11 2
5 3 2    12 1
12 3 1
```

Teen rooms me pehle teen yatri 2, 1 aur 3 lete hain. Chautha minute 7 par room 1 ka wait karta hai. Paanchva minute 11 tak rukta hai, jab rooms 1 aur 2 khaali hain, aur 3 ke paas wala 2 leta hai.

## Samasya samjho

- Line sakht hai: baad wale yatri ko kabhi pehle room nahi milta.
- Room usi minute se khaali hai jab wo chhoda jaata hai.
- Abhi tak khaali hue saare rooms chunaav me shamil hain.

> **Note:** Wait judta jaata hai, to minute kisi bhi arrival time se bahut bada ho sakta hai.

## Hal tak pahuncho

### Example 1: do rooms aur ek line

2 rooms. Yatri (1, 1, 5), (1, 2, 8), (2, 2, 1). Pehle do 1 aur 2 lete hain. Teesre ko room nahi milta aur wo minute 6 tak rukta hai, jab sirf room 1 khaali hai, to wo 1 leta hai.

**Kyun ye example?** Chaha hua room nahi milta, kyunki us minute wo abhi bhara hai.

### Brute force

Har room ka khaali hone ka time rakho aur har yatri ke liye saare rooms scan karo. 50000 rooms aur 100000 yatriyon me ye 5 * 10^9 steps hain.

### Optimal

Ek ghadi `now = max(now, t)` rakho. Bhare rooms chhodne ke minute ke min-heap me hain. Koi room khaali na ho to ghadi heap ke top par le jao. Phir khatam ho chuka har room nikaal kar ordered set me daalo. Sabse paas wala room `p` ka successor ya predecessor hai; barabari par predecessor lo. Use hatao aur heap me daalo. Har yatri O(log m) ka hai.

## Code likho

Input padho, `giveRooms` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:retiring-room-nearest-wanted-n-run]]

Time complexity O((n + m) log m) hai aur extra space O(m) hai.

Aam galti: ghadi ke kudne par sirf ek room khaali karna. Usi minute khatam hone wale baaki rooms chunaav se gayab ho jaate hain.

**Heap batata hai kab khaali hoga; ordered set batata hai kaunsa khaali sabse paas hai.**
