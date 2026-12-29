## Samasya

**Limit wale columns ke beech tasks le jao, yaad rakho wo kahan the, aur kisi bhi filter se search karo.**

```text
Input                          Output
12                             yes
column todo 3                  yes
column doing 1                 yes
add t1 todo 2 fix gate         yes
add t2 todo 3 paint the hall   yes
add t3 todo 2 fix lamp         yes
move t3 doing                  t1 t3
word a fix                     t1
in b todo                      todo doing
both c a b
search a
search c
history t3
```

`t1` aur `t3` dono mein word `fix` hai. `Both` ko column `todo` bhi chahiye, aur `t3` `doing` mein ja chuka hai, isliye ek task bachta hai.

## Samasya samjho

- Filter is waqt ka task dekhta hai, isliye rakha hua filter move ke baad naye jawab deta hai.
- Bhara column mana karta hai, aur mana hua move task ko wahin chhodta hai.
- Jo lists bahar jaati hain wo copies hain.

> **Note:** Round mein jaldi poocho ki kaun si searches aayengi. "Koi bhi" wo jawab hai jo design tay karta hai.

## Hal tak pahuncho

### Example 1: do columns wala school mela

Column plan mein 2 tasks aate hain, column ready mein 1. Tasks p aur r plan mein hain. p ready mein jaata hai. r bhi jaana chahta hai, ready bhara hai, aur r plan mein rehta hai. p ki history plan, ready hai; r ki history plan hai.

**Kyun ye example?** Ek allowed aur ek mana hua move dikhate hain ki kya badalna chahiye aur kya nahi.

### Brute force

Board ko har search ka apna method do: word se, column se, dono se. Teen sawaalon par hi saat mel ban jaate hain, aur bahar ke filter ka andar aane ka raasta nahi.

### Optimal

`Task` apna itihaas rakhta hai, aur uska abhi wala column bas aakhri entry hai. `Column` apni limit rakhta hai aur batata hai ki bhara hai ya nahi. `Filter` mein ek sawaal hai, aur `Both` do filters se bana filter hai. Isliye `search` ek line ki hai aur kabhi nahi badalti. Move pehle check karta hai, phir badalta hai.

```text
     «interface»
       Filter <-------------- TaskBoard
     matches(task)  search    add, move, tasks, history
      ^  ^  ^  ^                |              |
      |  |  |  |                | 0..*         | 0..*
      |  |  |  Longer         Column -------> Task
      |  |  |  (program's)    limit, order    id, title,
      |  |  Both --> 2 Filter                 past columns
      |  InColumn
    HasWord
```

## Code likho

Ek `TaskBoard` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) for a search or a move, O(1) for the rest hai aur extra space O(n) hai.

Aam galti: Andar ki list bahar de dena. Caller history mein ek word jodta hai, aur achanak task maanta hai ki wo kisi aur column mein hai.

**Sawaal caller ko laane do; board sirf tasks laata hai.**
