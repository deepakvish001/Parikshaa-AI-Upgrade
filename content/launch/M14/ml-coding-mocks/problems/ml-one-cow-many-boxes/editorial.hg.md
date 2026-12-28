## Samasya

**Bahut se boxes mein har bheed ka sabse sure box rakho, har kind ke liye alag, score ke kram mein.**

```text
Input                  Output
1                      3 0 2 4
5 0.30 50 10
0 0 10 10 0.9000 0
1 0 11 10 0.8000 0
1 0 11 10 0.7000 1
20 20 30 30 0.2000 0
0 5 10 15 0.6000 0
```

Box 1 lagbhag wahi jagah dhakta hai jo box 0, aur kind bhi wahi hai, isliye hat jaata hai. Box 2 usi jagah par hai par kind alag hai, isliye dono bachte hain.

## Samasya samjho

- Floor apne se kam scores hatata hai, barabar wale nahi.
- Box hatane ke liye overlap limit se zyada hona chahiye.
- `most` saare kinds ko milakar ginta hai, hatane ke baad.

> **Note:** Poore numbers se comparison exact hota hai: 100 guna shared ko limit guna covered se milao, division ki zaroorat nahi.

## Hal tak pahuncho

### Example 1: line mein teen box

Box 0 se 10, 4 se 14 aur 8 se 18, sab 10 oonche, scores 0.9, 0.8, 0.7, limit 40. Pehla bachta hai. Doosra uske saath 140 mein se 60 share karta hai, lagbhag 43 percent, aur hat jaata hai. Teesra pehle ke saath 180 mein se 20 share karta hai, lagbhag 11 percent, aur bachta hai.

**Kyun ye example?** Teesra box doosre ko bhi 43 percent dhakta hai, par doosra hat chuka hai, isliye uski baat nahi chalti.

### Brute force

Har box ko plain loop mein har rakhe hue box se milao. 5,000 door door ke boxes par ye Python mein 12.5 million pairs hain, bahut dheema.

### Optimal

Ek baar ghatte score se sort karo. Wait karne walon mein pehla box rakho, sab wait karne walon ke saath uska overlap ek array step mein nikalo, aur usi kind ke bheed wale hata do. Ab jo line mein pehla hai wo har rakhe box se bach chuka hai, isliye agla wahi rakha jaata hai. `most` par ruk jao.

## Code likho

Input padho, `kept_boxes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n + n * kept) hai aur extra space O(n) hai.

Aam galti: Hatane se pehle hi list ko `most` boxes par kaat dena. Sabse achhe kuch box sab ek hi gaay ke ho sakte hain.

**Sabse sure ko rakho, uski bheed hatao, aur phir se poocho.**
