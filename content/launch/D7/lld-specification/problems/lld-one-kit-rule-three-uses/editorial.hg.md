## Samasya

**Ek hi rule object se kit parkho, kits chuno aur sabse chhoti kit banao.**

```text
Input                     Output
9                         no
atleast p plates 4        big
atmost c cups 6           4 4 0 0
nofewer s spoons plates
every party 3 p c s
kit small 4 3 0 0
kit big 5 5 6 2
check party small
filter party
build party
```

`s` plates jitne spoons maangta hai. `small` ise todti hai, `big` nahi, aur nayi kit mein ye spoons ko 4 tak badhata hai.

## Samasya samjho

- `accepts` dekhta hai aur `lift` badalta hai. Dono alag hain, isiliye `check` se kuch nahi bigadta.
- Banate waqt ginti sirf badhti hai, isliye jo rule jaag gaya wo jaaga hi rehta hai.
- `AtMost` banane mein madad nahi kar sakta, par nateeje ko mana kar sakta hai.

> **Note:** Check karna, chunna aur order par banana, specification ke teen jaane maane use hain.

## Hal tak pahuncho

### Example 1: soup aur bread

`When(bowls, 1, AtLeast(spoons, 5))` `AtLeast(bowls, 2)` se pehle hai. Pehla round sirf bowls badhata hai. Doosre round ko 2 bowls milte hain aur wo spoons ko 5 karta hai. Teesre round mein kuch nahi badalta.

**Kyun ye example?** Rules ka kram tay karta hai ki kitne round lagenge, ye nahi ki kya banega.

### Brute force

Ek checker, ek query aur ek packer likho. Teeno mein wahi numbers hain, aur jis din rule badla, unme se ek chhoot jaata hai.

### Optimal

Har rule ko dono methods milte hain, isliye uska number ek hi jagah hai. `check` aur `filter` sawaal aage bhej dete hain. `build` khaali se shuru karke tab tak lift karta hai jab tak `total()` ruk na jaaye. Koi ginti rule ki maang se zyada nahi hai, isliye ab `accepts` na kahe to aisi kit hai hi nahi.

```text
     KitDesk ------------> «interface» Rule <-------------+
     check(kit)       1    accepts(kit)                   |
     filter(kits)          lift(kit)                      |
     build()                                              |
        |            ^        ^       ^      ^      ^     |
        | makes      |        |       |      |      |     |
        v         AtLeast  AtMost   Every  When  NoFewer  |
       Kit                            |      |  (program) |
     get, set                         +------+------------+
     total, copy                      0..*    1
```

## Code likho

Ek `KitDesk` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r) for a check, O(t · r) for a build with t rounds hai aur extra space O(r) hai.

Aam galti: Lift karke dekhna ki kuch badla ya nahi, aur use check kehna. Jawab sahi hai, par shelf ki kit ab doosri ho gayi.

**Rule ko ek object mein rakho, aur har use sirf apna loop laaye.**
