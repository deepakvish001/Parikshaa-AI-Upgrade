## Samasya

**Har team ke liye wo pehla event batao jiske baad uske stations me kaafi charge ho.**

```text
Input      Output
4 5 3      5 3 -1
2 1 5
1 1 2
2 2 3
1 3 2
2 3 4
8 2 2 3
11 2 1 2
1 1 4
```

Station 2 ko cable se pehle diye 5 units nahi milte, to team 1 ko event 5 tak rukna padta hai.

## Samasya samjho

- Plug-in sirf us waqt group me maujood stations tak pahunchta hai.
- Team ka total kabhi nahi ghatta.
- Team ke stations kai groups me ho sakte hain.

> **Note:** Cables sirf jodti hain, to disjoint set theek baithta hai.

## Hal tak pahuncho

### Example 1: do stations

Station 1 par 4 plug karo, 1 aur 2 jodo, phir 1 plug karo. Station 1 par 5 aur station 2 par 1 hai. Sirf station 1 wali team ko 5 chahiye: event 1 ke baad 4 hai, to wo event 3 ke baad ready hai.

**Kyun ye example?** Isse dikhta hai ki purana charge wahin rehta hai.

### Brute force

Har team ke liye events dobara chalao. Ye `20000` teams gunaa `20000` events hain, har ek me kai stations.

### Optimal

Total sirf badhte hain, to har team ka jawab binary search se milta hai. Saari searches saath chalao: ek round me teams ko unke beech wale event par rakho, events ek baar chalao aur har team ko apne event par jaancho. Lagbhag 15 rounds kaafi hain. Charges ke liye size se judne wala disjoint set rakho, bina path compression ke. Station ka charge root tak ke stored numbers ka jod hai. Plug-in root me judta hai. Jab root `b` root `a` ke neeche jaaye, `b` se `a` ka number ghatao; jod waise hi rehte hain aur `a` ke aage wale jod `b` tak pahunchte hain.

## Code likho

Input padho, `readyTimes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:first-night-a-team-has-enough-run]]

Time complexity O((m + S) log m log n) hai aur extra space O(n + m + S) hai.

Aam galti: naye aane walon ko purana charge dena, ya stored numbers theek kiye bina path compress karna.

**Badhti quantity ke bahut saare "pehli baar" wale sawaal apni binary search baant sakte hain.**
