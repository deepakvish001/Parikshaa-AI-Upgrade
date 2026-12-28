## Samasya

**Har mile box ko sahi, galat ya skip mark karo, har class aur line ki precision recall curve banao, aur uska average lo.**

```text
Input               Output
1                   0.83333333
3 4 2 1 area        -1.00000000
0.5                 0.83333333
0 0 0 0 0 4 4
1 0 0 0 0 4 4
1 0 1 10 0 14 4
0 0 0 0 4 4 0.9
0 0 0 0 4 4 0.8
1 0 10 0 14 4 0.7
1 0 0 0 4 4 0.6
```

Skip hua box koi ginti nahi badalta. Aakhri box sahi hai, isliye poore recall par precision 1/2 se 2/3 ho jaati hai, aur area 1/2 guna 1 plus 1/2 guna 2/3 hai.

## Samasya samjho

- Ek class ke saari photos ke boxes ek hi list mein hain; photo sirf jodne mein dekhi jaati hai.
- Usi car par doosra box galat hai.
- Jis class mein ginne layak gaadi nahi, wo mean se baahar hai.

> **Note:** Score kitna bada hai isse farq nahi padta, sirf uske diye kram se. Jo detector apne saare score aadhe kar de uska AP wahi rehta hai.

## Hal tak pahuncho

### Example 1: chaar gaadiyan, pehla box galat

Marks: galat, sahi, sahi, sahi. Precision 0, 1/2, 2/3, 3/4 hai, recall 0, 1/4, 1/2, 3/4 par. Peeche se dekho to har jagah sabse achhi 3/4 hai, isliye area 3 guna 1/4 guna 3/4, kareeb 0.56.

**Kyun ye example?** Curve upar chadhti hai, aur uthi hui curve har pehle wale step ko utha deti hai.

### Brute force

Har class aur line ke liye har box par saari gaadiyan dekho, aur har reading par saare steps. 8,000 boxes, 6,000 gaadiyan aur 10 lines par ye sainkdon million steps hain.

### Optimal

Gaadiyon ko class aur photo se baanto, taaki box thodi si gaadiyon se mile. Har line ke liye "li ja chuki" ki ek row rakho aur ek hi chakkar mein saari lines mark karo. Phir cumulative sums ginti dete hain, peeche se running maximum uthi hui precision deta hai, aur area sahi boxes par uska sum divide by G hai. Grid ke liye binary search har recall tak pahunchne wala pehla step dhoondhta hai.

## Code likho

Input padho, `camera_map` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(D log D + L (pairs in one photo + D)) hai aur extra space O(L T + D) hai.

Aam galti: Recall ko 0.01, 0.02 jaise decimals se compare karna. Kuch barabar values tab aakhri digit mein alag nikalti hain, aur 101 mein se ek reading kho jaati hai.

**Pehle mark karo, ek baar chalo, ant se peeche dekho.**
