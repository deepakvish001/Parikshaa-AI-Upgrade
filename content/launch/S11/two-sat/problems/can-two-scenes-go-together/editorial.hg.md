## Samasya

**Bahut saare wishes ke jodon ke liye batao ki har note maanne wale kisi plan me dono ho sakte hain ya nahi.**

```text
Input     Output
3 2 4     NYNY
1 I 2 I
2 O 3 I
1 O 2 O
1 O 3 I
1 O 3 O
2 I 3 I
```

Scene 1 outdoor hone se scene 2 indoor aur phir scene 3 indoor ho jata hai, to scene 3 outdoor ki wish bhi saath me namumkin hai.

## Samasya samjho

- Note do choices ka "ya" hai.
- Har sawaal apne aap me alag hai.
- Notes hi namumkin hon to har jawab N hai.

> **Note:** Har sawaal par poora check dobara chalane me karib 40000 guna 16000 steps lagte hain.

## Hal tak pahuncho

### Example 1: aisi wish jo khud ko hi haraati hai

Notes: (scene 1 O ya scene 2 I) aur (scene 1 O ya scene 2 O). Agar scene 1 indoor ho to scene 2 ko dono hona padega, to scene 1 indoor akele hi namumkin hai. Jo sawaal ye maange use N milta hai, doosri wish kuch bhi ho.

**Kyun ye example?** Isse dikhta hai ki ek wish akeli hi namumkin ho sakti hai, doosri se takraye bina.

### Brute force

Saare plans try karo aur dono wishes wala dhoondo. 2000 scenes ke saath ye namumkin hai.

### Optimal

Har note do arrows deta hai. Strongly connected components nikalo; kisi scene ki dono jagah ek component me hon to har jawab N. Warna koi choice maanne se uski pahunch ki har cheez majboor ho jati hai. Maane hue choices ka set tabhi poora ho sakta hai jab unme se koi bhi kisi maane hue choice ke ulte tak na pahunche. Do wishes P aur R ke liye: P not-P tak na pahunche, R not-R tak nahi, aur P not-R tak nahi (chautha case wahi arrow ulta hai). Components ko Tarjan order me chalo, unke reach sets ko bits me OR karo, aur har sawaal teen bit tests ka hai.

## Code likho

Input padho, `whichWishesWork` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:can-two-scenes-go-together-run]]

Time complexity O(n + m + (n + m) · n / 64 + q) hai aur extra space O(n^2 / 64) hai.

Aam galti: sirf ye test karna ki ek wish doosri ke ulte tak pahunchti hai, aur bhoolna ki wish apna hi ulta majboor kar sakti hai.

**Satisfiable 2-SAT me assumptions sirf kisi negated assumption tak ke path se fail hote hain.**
