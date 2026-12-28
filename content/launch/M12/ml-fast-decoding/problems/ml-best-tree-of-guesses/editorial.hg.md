## Samasya

**Andazon ka wo tree chuno jo apne time ke hisaab se sabse zyada expected tokens de.**

```text
Input                     Output
1                         1.674074074 3 2
2 3 2 0.100000 0.050000
0.6000 0.3000
```

Teen sabse likely nodes 0.6, 0.36 aur 0.3 hain. Muft token ke saath ye 2.26 tokens hue, aur 2 levels par 3 nodes ka time 1.35 hai.

## Samasya samjho

- Node apne raaste ke chances ka guna jodta hai, tree mein aur kuch bhi ho.
- Depth aur nodes ka daam alag alag lagta hai.
- Khaali tree ki speed 1 hai, isliye jawab 1 se neeche kabhi nahi.

> **Note:** Sirf sabse likely node jodte jaana kaafi nahi. Agla likely node naya level khol sakta hai aur poora draft step le sakta hai, jabki ek sibling lagbhag utna hi likely hai aur us kharch se bacha hai.

## Hal tak pahuncho

### Example 1: do ranks, saste nodes

Chances 0.5 aur 0.4, do nodes. Do sabse likely 0.5 aur 0.4 hain, level 1 par: depth 1 par tokens 1.9. Chain 0.5 aur 0.25 deti hai: depth 2 par 1.75. Flat tree dono hisaab se jeetta hai.

**Kyun ye example?** Isse dikhta hai ki upar ki doosri choices aksar neeche ki pehli choices se behtar hoti hain.

### Brute force

Har tree try karo. 3 ranks ke saath root ko ginkar 5 nodes ke hi 273 trees hain, aur har naye node par ginti lagbhag chhe guna badhti hai.

### Optimal

Jod ka mean means ka jod hota hai, isliye har node ki keemat tay hai: uska path chance. Depth limit `d` tay karo; level `d` tak ke best `m` nodes wahi hain jinki keemat sabse badi hai, aur parents saath aate hain kyunki guna kabhi badhta nahi. Level `d + 1` ke liye rakhe hue chances ko `r` se guna karo aur `N` sabse bade rakho. Milao, running sum lo, time se bhaag do, aur har `d` aur `m` par compare karo. Chune hue nodes level `d` tak na pahunchen to chhoti limit unhe pehle hi behtar time de chuki hai.

## Code likho

Input padho, `best_tree` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(D * N * B * log(N * B)) hai aur extra space O(N * (B + D)) hai.

Aam galti: Poori depth `D` ke saath ek hi search chalana aur usse best size padhna. Tab wo kam gehre trees kabhi nahi dikhte jo likely gehre nodes chhodte hain.

**Pehle tedhe kharch ko tay karo; phir bas sabse bade numbers lene hain.**
