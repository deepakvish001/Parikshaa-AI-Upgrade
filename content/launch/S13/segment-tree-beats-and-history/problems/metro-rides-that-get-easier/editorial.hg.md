## Samasya

**Stations ki ek range me wo pairs gino jinme pehle par sabse zyada aur aakhri par sabse kam bheed ho.**

```text
Input         Output
6 3           6
5 3 4 2 1 6   3
1 6           1
2 5
3 4
```

Station 1 se teen easy safar shuru hote hain, station 3 se do aur station 4 se ek. `2..5` ke andar station 1 ke teeno nahi hain, to 3 bachte hain.

## Samasya samjho

- Dono sire range ke andar hone chahiye, aur `a` `b` se pehle.
- Dono siron par barabar bheed chalti hai.

> **Note:** Sirf safar ki apni bheed matter karti hai, isliye safar easy hai ya nahi, ye sawaal par nahi tikta.

## Hal tak pahuncho

### Example 1: stack jiska top nikal jaata hai

Bheed 4, 2, 3, 1 lo. Station 2 par start 1 ko ek safar milta hai. Station 3 par 3 log hain: start 2, 0 safar ke saath nikalta hai. Station 2 par 3 se kam log hain, to start 1 ko kuch nahi milta. Station 4 par starts 1 aur 3 dono ko ek milta hai. Kul 3.

**Kyun ye example?** Isme ek start nikalta hai, ek ruka rehta hai, aur ek baar poore stack ko fayda hota hai.

### Brute force

Har pair ko test karo. Har start me alag se 1 jodne wala loop bhi karib 16 billion steps leta hai jab bheed lagataar girti hai.

### Optimal

`b` ko aage badhao. `b` se kam logon wale starts pop karo. Pop hue start ka number pakka hai: use uske station par likho. `s` ko `b` se kam logon wala aakhri station maano. `s` ke baad ke saare starts ko ek safar milta hai, aur wo stack ka upar wala hissa hain. Depth par difference array rakho: ek badlav poore upar wale hisse me 1 jodta hai. Naye start ka number 0 hona chahiye, to uska difference neeche ke jod ko kaat deta hai. `l r` ke liye, `b = r` par, `l` se aage ke likhe numbers aur stack ka `l` se aage ka hissa jodo. Block sums dono kaam karib `√n` steps me karte hain.

## Code likho

Input padho, `easyRides` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:metro-rides-that-get-easier-run]]

Time complexity O(n log n + q · √n) hai aur extra space O(n + q) hai.

Aam galti: naye start ke neeche purana jod chhod dena. Tab wo neeche wale start ke safar bhi le leta hai.

**Agar sirf zinda items badal sakte hain aur wo stack banate hain, to range update suffix update ban jaata hai.**
