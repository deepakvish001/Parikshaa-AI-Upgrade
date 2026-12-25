## Samasya

**Ghadi aage badhane par plan kiye kaam kis order mein chalte hain, jab kaam chalte chalte plan bhi badalte hain?**

```text
Input                         Output
5                             cancel horn no
add bell 5 1                  lamp 2
add gate 5 3 spawn flag 0 9   gate 5
add lamp 2 0                  flag 5
cancel horn                   bell 5
run 10                        now 10
```

Sample 1 mein `lamp` 2 par chalta hai, phir 5 par `gate` priority se tie jeetta hai. Wo delay 0 se `flag` rakhta hai, jo 5 par hi due hai aur priority 9 se `bell` ko peeche chhodta hai.

## Samasya samjho

- Task ke andar `now()` us task ka due time hai, isliye delay wahin se ginte hain.
- `id` replace karne par use calls ke order mein nayi jagah milti hai.

> **Note:** ek `runUntil` ke kisi bhi do tasks ke beech plan badal sakta hai.

## Hal tak pahuncho

### Example 1: ek kaam jo doosre ko bula leta hai

`x` ko 3 par priority 1 se aur `y` ko 3 par priority 0 se rakho, aur `x` delay 0, priority 5 ka `z` plan karta hai. 4 tak chalao. Sabse achha `x` hai; ghadi 3 par hai aur `z` due 3 ke saath judta hai. Ab `y` aur `z` mein `z` jeetta hai. Phir `y` chalta hai aur ghadi 4 par jaati hai.

**Kyun ye example?** run se pehle bani list mein `z` kabhi hota hi nahi.

### Brute force

Due tasks ko ek baar sort karke order mein chalao. Code chhota hai, par run ke dauraan plan hua task chhoot jaata hai aur cancel hua bhi chal jaata hai.

### Optimal

Waiting tasks ko `id` ke hisaab se `Map` mein rakho, taaki replace aur cancel ek ek step ho. Har run se pehle sabse chhota due time, phir sabse badi priority, phir sabse chhota sequence number dhoondho. Use hatao, ghadi uske due time par rakho, aur tab call karo, taaki wo khud ko dobara plan kar sake. Kuch due na ho to ghadi `t` par rakho. 2000 commands par ye scan kaafi tez hai.

## Code likho

Ek `Scheduler` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q^2) hai aur extra space O(q) hai.

Aam galti: shuru mein hi ghadi `t` par rakh dena, jisse task ke andar har delay galat waqt se ginta hai.

**Scheduler aakhri task se pehle banaye order par kabhi bharosa nahi karta.**
