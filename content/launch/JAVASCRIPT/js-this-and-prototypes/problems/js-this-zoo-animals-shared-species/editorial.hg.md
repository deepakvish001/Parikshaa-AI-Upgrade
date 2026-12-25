## Samasya

**Kaunsa function animal ko apna name aur khane ki ginti deta hai jabki baaki sab species ke paas rahe?**

```text
Input       Output
4           animal 1
1 1 sheru   sheru ate 7
2 1         new sound
4 1 grr     sheru grr 2
3 1
```

Sheru lion se adopt hota hai aur 7 khata hai. Phir lion `grr` seekhta hai; sheru ka apna sound nahi hai, to wo bhi yahi bolta hai, 2 own properties ke saath.

## Samasya samjho

- Species adopt ke baad bhi badalti hain, isliye unki values copy nahi kar sakte.
- Own properties ki ginti batati hai ki kuch extra copy hua ya nahi.

> **Note:** padhna prototype link se upar jaata hai, likhna nahi jaata.

## Hal tak pahuncho

### Example 1: lion se do link door ek cub

`golu` ko species 4 se adopt karo. Golu ke paas `name` aur `eaten` hain. Khana dene par `this.meal` chalta hai: golu ke paas nahi, cub object ke paas 3 hai, to `eaten` 3 ho jaata hai. Bolne ke liye `sound` chahiye: golu par nahi, cub par nahi, lion par `roar` milta hai. Golu ko 9 ka meal do to uske paas teen properties ho jaati hain; cub ab bhi 3 hi batata hai.

**Kyun ye example?** har missing property ek ya do link upar mil gayi.

### Brute force

Species ki saari fields har animal mein copy karo. Phir naye sound ke liye us species aur us par bani species ke har animal par jaana padega, aur jo value animal ne khud set ki hai use mitana nahi hai.

### Optimal

`Object.create(species)` `species` se juda ek khali object deta hai. Us par `name` aur `eaten` set karke return karo. Jo read animal par fail ho wo species par jaata hai, aur cub se aage lion par. `feed` mein `this` ab bhi animal hai, isliye `this.eaten` usi ka hai. Ek animal ko `meal` dene se shared value sirf usi ke liye chhup jaati hai.

## Code likho

Input padho, `adopt` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: species ko naye object mein spread karna, jo tab tak theek dikhta hai jab tak sound na badle.

**Prototype se share karo, object par sirf uska apna rakho.**
