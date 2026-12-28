## Samasya

**Katora wali chhalaangon se neechi jagah tak jao, jo do tarah se surakshit ki gayi hain: bend table ka shift aur step ki halving.**

```text
Input                 Output
1                     1.250000000
1 1 0.125 0.2 0.001   1 2 1
-1
0
1
0.5
```

Bend -0.25 ko 0.125 tak uthaya jaata hai, jisse lambi chhalaang 3 milti hai. Do halvings use 0.75 kar deti hain, aur drone 1.25 par utarta hai.

## Samasya samjho

- Shift har chhalaang ke liye naya hota hai; wo judta nahi jaata.
- $t$ har chhalaang mein 1 se shuru hota hai, isliye achhi jagahon par poori chhalaang lagti hai.
- $g \cdot s$ 0 se neeche hai, isliye allowed unchai hamesha abhi ki unchai se neeche hai.

> **Note:** Ghaati ke tal ke paas na shift chahiye na halving, aur chhalaangon ki raftaar saade tareeke jaisi ho jaati hai.

## Hal tak pahuncho

### Example 1: ek direction, chhota bend

A = -1, b = 0, c = 1, x = 0.5 aur floor 0.5 lo. Slope -0.375 hai aur bend -0.25 mein 0.75 joda jaata hai. Chhalaang 0.375 / 0.5 = 0.75 hai, 1.25 tak. Share 0.2 ke saath allowed unchai -0.109 - 0.056 = -0.166 hai, aur unchai -0.171 hai: koi halving nahi.

**Kyun ye example?** Sample 1 ke saath rakh kar dikhta hai ki bada floor chhoti aur surakshit chhalaang deta hai.

### Brute force

Eigenvalues ke liye table ko dheere dheere ghumao aur elimination haath se karo. Raasta wahi milta hai, par 40 directions mein har chhalaang par laakhon saade operations lagte hain.

### Optimal

Agar istemaal ki gayi table ka har eigenvalue positive hai, to g · s = -s · H s negative hai aur zameen s ke saath shuru mein girti hai. Isliye koi kaafi chhota t test zaroor paas karega, aur halving hamesha khatam hoti hai. `eigvalsh` sabse chhota eigenvalue deta hai; diagonal mein ek number jodne se sab utna hi khisakte hain.

## Code likho

Input padho, `find_floor` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(most · d^3) hai aur extra space O(d^2) hai.

Aam galti: Kisi bhi kam unchai ko maan lena. Tab steps zameen ko kam se kam girate jaate hain aur samtal jagah tak kabhi nahi pahunchte.

**Pehle pakka karo ki direction neeche jaati hai, phir pakka karo ki step kaafi chhota hai.**
