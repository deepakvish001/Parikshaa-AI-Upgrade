## Samasya

**Tay karo ki khaali worker agla video kiska le, taaki intezaar customers ki ginti par ho, sabse bade customer ke size par nahi.**

```text
Input         Output
12            t1 big v1
2             t2 tara v4
add big v1    t3 big v2
add big v2    t4 nothing
add big v3    t5 big v3
add tara v4   t6 nothing
take t1
take t2
take t3
take t4
done t1
take t5
take t6
```

`big` ne `tara` ke video se pehle 3 videos bheje. Common queue me `tara` 3 videos ka intezaar karti. Yahan `v1` ke baad `big` circle ke end me jaata hai, isliye agla turn `tara` ka hai.

## Samasya samjho

- Turns se workers customers me bantte hain. Cap ek customer ko lambe videos se saare workers rokne nahi deta.
- Circle me jagah tabhi tak pakki hai jab tak kaam waiting hai. Jiske paas kaam nahi, wo jagah bacha kar nahi rakh sakta.
- Crash customer ki galti nahi hai: video apni queue ke front me wapas jaata hai, aur slot khaali ho jaata hai.

> **Note:** Cap par pahuncha customer apni jagah rakhta hai. Use sirf is ek `take` ke liye chhoda jaata hai.

## Hal tak pahuncho

### Example 1: bhara hua customer apni jagah rakhta hai

`cap` 1 lo. `a` ka `p1` running aur `p2` waiting hai, aur wo sabse aage khada hai; `b` `p3` ke saath uske peeche hai. Ek `take` `a` ko chhod kar `p3` deta hai. Phir `b` `p4` bhejta hai aur end me judta hai. `p1` poora hota hai. Agla `take` `p2` deta hai: `a` abhi bhi sabse aage hai.

**Kyun ye example?** Chhode jaane par `a` ko hila dete to `b` ko ab phir turn milta, `a` ko ek bhi milne se pehle.

### Brute force

Saare videos ek list me rakho, har customer par stamp ke saath, aur har take par sab kuch dekho. Yaani ek video dene ke liye 2000 tak nazar.

### Optimal

3 cheezein rakho: har customer ki queue, uski running ginti, aur un customers ka circle jinka kaam waiting hai. Judne ka niyam ek method me rakho, jo `add` aur `crash` dono use karein. Tab circle aur queues kabhi alag baat nahi kehte, aur `take` sirf un thode customers ko chhodta hai jo bhare hue hain.

## Code likho

Ek `FairLine` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(customers) for take, O(1) for the rest hai aur extra space O(waiting videos + customers) hai.

Aam galti: Ek common queue aur uske upar cap. Tab worker ko bade customer ke sainkdon videos me khodna padta hai ki koi aisa mile jo shuru ho sake, aur chhota customer pehle jaisa hi rukta hai.

**Fair ka matlab customers ko barabar turns hai, messages ko barabar turns nahi.**
