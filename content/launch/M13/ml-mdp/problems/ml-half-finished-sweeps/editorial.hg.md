## Samasya

**Ek hi score table par adhoori sudhaar jobs ki list chalao, har job apne exact update kram ke saath.**

```text
Input        Output
1            3.000000 6.000000
2 2 0.50 3   4.000000 7.000000
100 0        4.500000 7.000000
0 100
0 100
0 100
2 1
4 3
0 0
hold 2
walk 1
urgent 1
```

Hold ke moves 3 aur 6 dete hain, walk 4 aur 7 banata hai, aur ek urgent step situation 0 ko 4.5 tak le jaata hai.

## Samasya samjho

- `hold` ek baar chunta hai aur phir sirf ek sasta product dohraata hai.
- `walk` mein baad wali situation wo istemaal karti hai jo pehle wali ne abhi seekha.
- `urgent` doori dono dishaon mein naapta hai, aur har step ke baad dobara.

> **Note:** Hamesha chalne do to teeno ek hi asli scores tak le jaate hain. Farq is mein hai ki chhote break mein kya milta hai.

## Hal tak pahuncho

### Example 1: ant mein inaam

Ek line mein teen situations, gamma 0.9. Situation 2 par 10 milte hain aur wo khud par hi lautti hai; baaki par 0 milta hai aur wo ek kadam daayein le jaati hain. Zero se shuru karke ek walk 0, 1, 2 par jaata hai aur sirf situation 2 ka score badal kar 10 hota hai. Teen urgent steps alag chalte hain: pehle situation 2 ka score 10 hota hai. Ab situation 1 aur situation 2 dono 9 door hain. Chhota number jeetta hai, isliye situation 1 ka score 9 hota hai, aur phir situation 2 ka 19.

**Kyun ye example?** Ye tie ka niyam dikhata hai, aur ye ki naya score padosiyon ko urgent bana deta hai.

### Brute force

Har step par har Q dobara nikaalo. 250 situations aur 3 moves par ye ek step mein 187,500 guna hain, 25,000 urgent steps mein chaar billion se zyada.

### Optimal

`hold` mein `P` ki chuni hui rows ek baar index karo. `walk` mein har situation sirf `P[s]` leti hai. `urgent` mein ek score d se badalta hai, aur `P` ka sirf us score ka column kaam ka hai: gamma guna d guna ye column Q mein jodo. Ab ek step S guna A mein hota hai.

## Code likho

Input padho, `run_plan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity hold aur walk ke liye O(k * S^2) aur urgent ke liye O(S^2 A + k * S A) hai aur extra space O(S^2 A) hai.

Aam galti: Urgent list ek baar bana kar usi par chalte jaana. Pehla badlaav hi kisi aur situation ko sabse urgent bana sakta hai.

**Sweep ka matlab is par tika hai ki har step ko kaunse scores dekhne ki ijaazat hai.**
