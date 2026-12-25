## Samasya

**Batao ki minute 0 se T tak har minute kaun sa source aage hai.**

```text
Input   Output
3 10    3
10 0    1 0
4 2     2 4
0 3     3 5
```

Board source 1 se shuru hota hai, jo badhta nahi. Source 2 aur 3 tez badhte hain aur minute 4 aur 5 par aage nikalte hain.

## Samasya samjho

- Har level `t` me ek seedhi line hai.
- Tez badhne wala source ek baar dheeme ko hara de to aage hi rehta hai.
- Barabar level par chhota number jeetta hai, to pehla jeetne wala minute dono numbers par nirbhar hai.

> **Note:** Koi source sirf do poore minutes ke beech sabse upar ho sakta hai. Wo list me nahi aana chahiye.

## Hal tak pahuncho

### Example 1: ek dab gaya source

Levels 8, 6 + t aur 3t lo. Source 2 pehli baar minute 3 par 9 ke saath source 1 ko harata hai. Source 3 minute 3 par 9 se tie karta hai, par uska number bada hai. Wo minute 4 par source 2 ko harata hai. To entries 0, 3 aur 4 se shuru hoti hain.

**Kyun ye example?** Minute 3 ka tie entry tay karta hai, aur dikhata hai ki ties me dhyan kyun chahiye.

### Brute force

Har minute par saare sources milao. Ek billion minutes aur 40000 sources ke saath ye kabhi khatam nahi hota.

### Optimal

Sources growth ke kram me dikhte hain, to `m` se sort karo, aur barabar `m` me sirf sabse oonche start wala, chhota number rakho. Unhe pehle minute ke saath stack par daalo. Naye source `i` aur top `j` ke liye, `i` tab jeetta hai jab `(m[i] - m[j])·t`, `b[j] - b[i]` tak pahunche, aur `i`, `j` se bada ho to plus 1. Divide karke upar round karo. Agar wo minute top ke start ke baad nahi, to top kabhi nahi dikhta: pop karo aur dobara dekho. `i` tabhi daalo jab uska minute `T` tak ho.

## Code likho

Input padho, `nightBoard` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:loudest-source-on-the-night-bo-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: wo hull lines rakhna jo sirf poore minutes ke beech aage hoti hain, ya crossing floating point se milana.

**Poore times par crossing point nahi, pehla jeetne wala time milao.**
