## Samasya

**Dashboard ek object se teen number maange, uske peeche kuch bhi ho.**

```text
Input               Output
10                  yes
member isha         web 2 open 8 h day 20
task k1 isha 5 12   unknown
task k2 isha 3 20   web
team web            no
add web isha
watch web
line web
line app
busiest
watch web
```

`web` Isha se poochti hai aur Isha apne tasks se: 2 khule, 8 ghante, din 20. `app` unknown hai, aur `web` do baar nahi lag sakta.

## Samasya samjho

- Task, member, team, project aur vendor, sabse wahi teen sawaal poochhe jaate hain.
- Poora hua task apne din ke liye bhi 0 deta hai, isliye kisi aur ko check nahi karna padta.
- Reserve project ka niyam hai, isliye `line` aur `busiest` dono use dekhte hain.

> **Note:** Raasta ab bhi chala jaata hai, par har object uska ek hi kadam leta hai. Barabar hisson ke aise tree ko composite kehte hain.

## Hal tak pahuncho

### Example 1: school ka mela

Reserve 2 wala project, ek team, ek member jiske tasks 3 ghante (din 5) aur 4 ghante (din 9) ke hain. Kul 9 ghante, din 9. Doosre task par 4 ghante kaam ke baad: 3 + 2 = 5 ghante, din 5.

**Kyun ye example?** Ghante aur din saath badalte hain, aur chhua sirf task ko gaya.

### Brute force

Dashboard mein chaar loops ek ke andar ek. Use har class ki har list pata honi chahiye, aur vendor, project mein seedha rakha member ya akeli team chhoot jaati hai.

### Optimal

Teeno sawaal `Group` mein ek baar likho, kisi bhi `Part` ke liye. `Member` aur `Team` kuch nahi jodte, `Project` sirf ghante badalta hai. Dashboard naam aur parts rakhta hai, aur sawaal ke waqt hi poochta hai.

```text
  Dashboard ---- asks ----> «interface» Part
  watch, line, busiest      openTasks, hoursLeft, lastDay
                              ^        ^        ^
                              |        |        |
                             Task    Group    Vendor
                             work    add      (the program's)
                                       ^  0..* parts: any Part
                                       |
                            Member   Team   Project
                                            reserve
```

## Code likho

Ek `Dashboard` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(t) for a question over t tasks hai aur extra space O(t) hai.

Aam galti: Jaldi jawab dene ke liye `add` mein hi number jod lena. Member ko tasks baad mein milte hain aur unpar kaam hota hai, aur rakha hua jod ye nahi jaanta.

**Summary maango, wo cheezein nahi jinhe tum khud ginoge.**
