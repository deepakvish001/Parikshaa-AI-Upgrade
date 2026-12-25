## Samasya

**Wo stops nikaalo jahan se sabse door wala stop jitna ho sake paas ho.**

```text
Input   Output
6       2 3
1 2
2 3
3 4
2 5
3 6
```

Stops 2 aur 3 se har stop zyada se zyada 2 roads door hai. Stops 1, 4, 5 aur 6 ko apne sabse door stop ke liye 3 roads chahiye.

## Samasya samjho

- Reach tree ki height hai jab wahi stop root ho.
- Ek ya do jawab hote hain, zyada kabhi nahi.

> **Note:** Jawab sabse lambe path ka beech hai, to do tabhi jab us path me roads ki ginti odd ho.

## Hal tak pahuncho

### Example 1: lamba path aur ek side stop

Path 1-2-3-4-5 lo aur stop 6 ko 2 se jodo. Pehle end stops 1, 5 aur 6 hatte hain. Phir 2 aur 4 end ban kar hatte hain. Sirf stop 3 bachta hai, wahi jawab hai.

**Kyun ye example?** Isse dikhta hai ki stops rounds me hatte hain, aur side stop beech ko nahi khiskata.

### Brute force

Har stop se search chalao aur sabse door ki doori note karo. 50000 stops par ye billions steps hain.

### Optimal

Leaf apne neighbour se behtar root kabhi nahi hota. To saare leaves ek saath hatao, isse har bache hue choice ki height ek kam hoti hai. Har stop ki degree rakho, aur jab wo 1 ho jaaye to use agle round me daalo. Jab zyada se zyada do stops bachein to ruko; sort karke return karo. Har road constant baar dekhi jaati hai, to time O(n) hai.

## Code likho

Input padho, `bestDepots` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-bus-depot-shortest-tre-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: rounds ke bina leaves ek ek karke hatana, ya tabhi rukna jab ek stop bache.

**Tree ko barabar chheelne ke baad jo bachta hai wahi uska centre hai.**
