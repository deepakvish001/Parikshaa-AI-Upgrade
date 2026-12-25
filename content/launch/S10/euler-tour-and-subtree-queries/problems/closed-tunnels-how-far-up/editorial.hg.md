## Samasya

**Tunnels khulne-band hone ke baad batao ki ambulance ek gaon se kitna upar ja sakti hai.**

```text
Input     Output
5 5       1
1 2 3 3   3
2 4       1
1 3
2 5
1 3
2 5
```

Badlaav se pehle 4 se 1 tak raasta khula hai, to jawab 1. 3 ke upar ki tunnel band hone par 5 se drive 3 par rukti hai. Khulne ke baad 1 tak jaati hai.

## Samasya samjho

- Toggle sirf ek tunnel badalta hai, v ke upar wali.
- Ambulance kabhi neeche nahi jaati.
- v ke theek upar band tunnel ho to jawab v hai.

> **Note:** Gaon ke upar band tunnels ki ginti upar jaate hue ya same rehti hai ya ghatti hai.

## Hal tak pahuncho

### Example 1: ek lambi road par do band tunnels

Road 1, 2, 3, 4, 5 lo aur 2 aur 4 ke upar ki tunnels band karo. Gaon 1 se neeche counts 0, 1, 1, 2, 2 hain. 5 se count 2 wala sabse upar ka ancestor 4 hai. 3 se 2 hai, kyunki 1 ka count 0 hai.

**Kyun ye example?** Do band tunnels dikhati hain ki sirf sabse paas wali upar ki tunnel matter karti hai.

### Brute force

v se tab tak upar chalo jab tak upar ki tunnel khuli ho. Ek lambi road aur 40000 events par ye billions steps hain.

### Optimal

count(v) ko v aur gaon 1 ke beech ki band tunnels maano. c ke upar ki tunnel band karna c ke poore subtree me 1 jodta hai, jo entry times ka ek block hai, isliye range update aur point query wala Fenwick tree lo. Upar jaate hue count badhta nahi, to jawab count(v) ke barabar count wala sabse upar ka ancestor hai. Binary lifting ise dhoondta hai: bade se chhote jumps try karo aur count same rahe tabhi kudo.

## Code likho

Input padho, `highestReach` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:closed-tunnels-how-far-up-run]]

Time complexity O((n + q) log² n) hai aur extra space O(n log n) hai.

Aam galti: sirf v par jodna. v ke neeche ke har gaon ko bhi band tunnel dikhti hai.

**Edge ka badlaav subtree ka badlaav hai, aur path par monotone value jumps se dhoondi ja sakti hai.**
