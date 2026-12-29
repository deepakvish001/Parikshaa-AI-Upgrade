## Samasya

**Har naam ke liye ek maker rakho aur naam maangne par use chalao.**

```text
Input                         Output
6                             new
put left lamp 2 wire switch   new
put left wire 0               new
put left switch 0             yes
has left switch               lamp#3(wire#1,switch#2)
get left lamp                 lamp switch wire
names left
```

Teen maker daale gaye aur kuch nahi bana. Lamp maangne par uska maker chalta hai, jo pehle wire aur switch maangta hai. Isliye unhe 1 aur 2 milte hain, aur lamp ko 3.

## Samasya samjho

- Container functions rakhta hai. Function intezaar kar sakta hai; bana hua part nahi.
- Maker ko container parameter mein milta hai, isliye wo kisi ek box se bandha nahi hai.
- Anjaan naam ek hi jagah mana hota hai, `get` mein, tab bhi jab maker maange.

> **Note:** Har dependency injection container ka dil yahi hai: naam se maker tak ka map.

## Hal tak pahuncho

### Example 1: ek cart jise frame chahiye

Cart daala aur maanga: `unknown frame`. Frame daalne ke baad wahi sawaal frame 1 aur cart 2 banata hai.

**Kyun ye example?** Daalne ka kram matter nahi karta, kyunki zarooratein istemal ke waqt hi dhoondhi jaati hain.

### Brute force

Ek function likho jisme har naam ki branch ho. Teen parts tak padhna aasaan hai. Har naya part use phir se khulwata hai, aur test kisi part ko badal nahi sakta.

### Optimal

Naam se maker tak ka map rakho. `put` ek entry likhta hai aur dekhta hai ki pehle kuch tha ya nahi. `get` maker dhoondhta hai, na ho to exception deta hai, aur use khud ko de kar chalata hai. Zarooratein maangna phir wahi `get` hai.

```text
     Container  o------------>  Maker (one for each name)
     put, get, has, names  0..*   make(container) returns a Part
          ^                          |            |
          |    asks for its needs    |            | makes
          +--------------------------+            v
                                                Part
                                             describe()
```

## Code likho

Ek `Container` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m) for a get that makes m parts hai aur extra space O(n) hai.

Aam galti: Part ko `put` ke andar banana. Saari zarooratein pehle aa chuki hon to chal jaata hai, par aise parts banata hai jo kisi ko nahi chahiye, aur sabko ek hi part deta hai.

**Cheez banane ka tareeka rakho, aur use zaroorat par banao.**
