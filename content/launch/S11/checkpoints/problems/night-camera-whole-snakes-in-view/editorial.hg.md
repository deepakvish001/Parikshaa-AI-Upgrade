## Samasya

**Origin ke aas-paas fixed angle ka wedge ghumao ki zyada se zyada poore segments andar aayein.**

```text
Input       Output
4 0 1       2
2 0 2 2
0 3 2 2
-1 1 -2 0
3 -1 0 -2
```

x axis se shuru 90 degree view me 0 se 45 aur 45 se 90 degree wale saanp aate hain.

## Samasya samjho

- Dono sire andar hon to segment andar hai, kyunki wedge convex hai.
- View ke dono kinare ginte hain.
- Doori se farak nahi padta.

> **Note:** Jis segment ki line camera se nahi guzarti wo 180 degree se kam ka arc leta hai.

## Hal tak pahuncho

### Example 1: ghadi par teen arcs

Arcs 10 se 40, 30 se 80 aur 350 se 20 degree hain, view 70 degree. 350 se shuru karne par 60 tak: pehla aur teesra fit. 10 se shuru karne par 80 tak: pehle do fit. Best 2.

**Kyun ye example?** Isse dikhta hai ki view ko zero disha paar karni pad sakti hai.

### Brute force

Har saanp ke sire ko view ka start maanakar saare saanp check karo: quadratic.

### Optimal

Har saanp ko uske clockwise sire se doosre tak ka arc likho, cross product se chunkar. Best view ko kisi arc start tak ghumaya ja sakta hai. Un starts par angle ke kram me chalo, har arc do baar, ek chakkar ke farak se. View se pehle shuru hone wale arcs nikalte hain; door wale kinare tak khatam hone wale aate hain. Door kinara start guna (c, d) hai, bilkul exact, to floating point nahi chahiye.

## Code likho

Input padho, `bestView` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:night-camera-whole-snakes-in-v-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: Floating point angles compare karna, jo kinaron ki barabari tod deta hai.

**Point ke aas-paas ki geometry ko gole par intervals banao aur har comparison integers me rakho.**
